/**
 * nethouseFullSync — полная синхронизация всех заказов из Nethouse в CachedOrder.
 * Синхронизирует ВСЕ статусы заказов.
 * Выручка = total_price только для статуса «Завершён» (is_completed=true, is_canceled=false).
 */
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;
const STANDART_TICKET_NAME = 'VidMK26 Москва Standart';
const STANDART_BASE_PRICE = 8900;
const STANDART_STEP = 5;
const STANDART_INCREMENT = 100;

const OPTION_KEYWORDS = [
  'AfterParty', 'After Party', 'Afterparty', 'afterparty',
  'Ротация', 'ротация', 'QR', 'визитк',
  'Обед', 'обед', 'lunch', 'Lunch',
  'Запис', 'запис', 'Recording', 'recording',
  'Шоурил', 'шоурил', 'showreel',
];

function isOption(name) {
  return OPTION_KEYWORDS.some(kw => (name || '').includes(kw));
}

async function getToken() {
  const token = Deno.env.get('NETHOUSE_API_TOKEN');
  if (token) return token;
  const refreshToken = Deno.env.get('NETHOUSE_REFRESH_TOKEN');
  const res = await fetch(`${BASE_URL}/refreshToken`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${refreshToken}`, 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`Token refresh failed: ${res.status}`);
  const data = await res.json();
  return data.token;
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function nethouseGet(path, token, retries = 3) {
  for (let i = 0; i < retries; i++) {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
    });
    if (res.status === 429) { await sleep(2000 * (i + 1)); continue; }
    if (!res.ok) { const t = await res.text(); throw new Error(`Nethouse ${res.status}: ${t}`); }
    return res.json();
  }
  throw new Error('Rate limit exceeded');
}

async function fetchAllPages(path, token, extra = '') {
  let results = [];
  let cursor = null;
  do {
    const c = cursor ? `&cursor=${cursor}` : '';
    const data = await nethouseGet(`${path}?limit=100${extra}${c}`, token);
    results = results.concat(data.data || []);
    cursor = data.meta?.next_cursor || null;
    if (cursor) await sleep(400);
  } while (cursor);
  return results;
}

async function sendTelegram(text) {
  const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
  await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
  });
}

function fmtPrice(n) {
  return new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
}

function buildOrderRecord(order, ots, ticketMap) {
  const isCompleted = order.is_completed === true && order.is_canceled !== true;
  const isCanceled = order.is_canceled === true;

  const tickets = ots.map(ot => ({
    ticket_id: ot.ticket_id,
    ticket_name: ticketMap[ot.ticket_id]?.name || `#${ot.ticket_id}`,
    price: typeof ot.price === 'number' ? ot.price : (ticketMap[ot.ticket_id]?.price || 0),
    is_option: isOption(ticketMap[ot.ticket_id]?.name || ''),
  }));

  // Фактическая выручка — только для завершённых заказов
  const totalAmount = isCompleted ? (order.total_price || order.total?.amount || 0) : 0;

  return {
    order_id: order.id,
    event_id: order.event_id || EVENT_ID,
    buyer_name: order.buyer_name || '',
    buyer_last_name: order.buyer_last_name || '',
    buyer_email: order.buyer_email || '',
    buyer_phone: order.buyer_phone || '',
    buyer_telegram: order.buyer_telegram || '',
    buyer_city: order.buyer_city || '',
    buyer_position: order.buyer_position || '',
    buyer_company: order.buyer_company || '',
    total_amount: totalAmount,
    payment_method: order.payment_method || '',
    promo_code: order.promo_code || order.promocode || '',
    promo_discount: order.promo_discount || order.discount || 0,
    utm_source: order.utm_source || '',
    utm_medium: order.utm_medium || '',
    utm_campaign: order.utm_campaign || '',
    utm_term: order.utm_term || '',
    is_completed: isCompleted,
    is_canceled: isCanceled,
    tickets,
    tg_notified: false,
    completed_at: order.completed_at || null,
    nethouse_created_at: order.created_at || null,
  };
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const token = await getToken();
    const filterParam = `&event_id=${EVENT_ID}`;

    // 1. Загружаем все данные из Nethouse
    const [tickets, orders, orderTickets] = await Promise.all([
      fetchAllPages('/tickets', token, filterParam),
      fetchAllPages('/orders', token, filterParam),
      fetchAllPages('/orderTickets', token, filterParam),
    ]);

    const ticketMap = {};
    tickets.forEach(t => { ticketMap[t.id] = t; });

    const orderTicketsByOrder = {};
    orderTickets.forEach(ot => {
      if (!orderTicketsByOrder[ot.order_id]) orderTicketsByOrder[ot.order_id] = [];
      orderTicketsByOrder[ot.order_id].push(ot);
    });

    // 2. Загружаем уже сохранённые заказы
    const existingCached = await base44.asServiceRole.entities.CachedOrder.list('-nethouse_created_at', 5000);
    const existingMap = {};
    existingCached.forEach(c => { existingMap[c.order_id] = c; });

    let created = 0;
    let updated = 0;

    // 3. Обрабатываем ВСЕ заказы из Nethouse (все статусы)
    for (const order of orders) {
      const ots = orderTicketsByOrder[order.id] || [];
      const record = buildOrderRecord(order, ots, ticketMap);

      if (!existingMap[order.id]) {
        // Новый — создаём
        await base44.asServiceRole.entities.CachedOrder.create(record);
        created++;
      } else {
        // Существующий — обновляем статус и суммы
        const cached = existingMap[order.id];
        const changed =
          cached.is_completed !== record.is_completed ||
          cached.is_canceled !== record.is_canceled ||
          cached.total_amount !== record.total_amount;

        if (changed) {
          await base44.asServiceRole.entities.CachedOrder.update(cached.id, {
            is_completed: record.is_completed,
            is_canceled: record.is_canceled,
            total_amount: record.total_amount,
          });
          updated++;
        }
      }
      await sleep(50);
    }

    // 4. Обновляем цену Standart (только по оплаченным)
    const paidOrders = orders.filter(o => o.is_completed === true && o.is_canceled !== true);
    const standartTicket = tickets.find(t => t.name === STANDART_TICKET_NAME);
    const standartSoldCount = orderTickets.filter(ot => {
      const isPaid = paidOrders.some(o => o.id === ot.order_id);
      return isPaid && ot.ticket_id === standartTicket?.id;
    }).length;

    const correctPrice = STANDART_BASE_PRICE + Math.floor(standartSoldCount / STANDART_STEP) * STANDART_INCREMENT;

    if (standartTicket) {
      const settings = await base44.asServiceRole.entities.StandartPriceSettings.list();
      if (settings.length > 0) {
        await base44.asServiceRole.entities.StandartPriceSettings.update(settings[0].id, {
          sold_count: standartSoldCount,
          current_price: correctPrice,
        });
      }
    }

    // 5. Telegram-уведомления для новых оплаченных без уведомления
    const freshCached = await base44.asServiceRole.entities.CachedOrder.list('-nethouse_created_at', 5000);
    const toNotify = freshCached.filter(c => c.is_completed && !c.is_canceled && !c.tg_notified);
    let notified = 0;

    for (const cached of toNotify) {
      const mainTickets = (cached.tickets || []).filter(t => !t.is_option);
      const mainTicketNames = mainTickets.map(t => t.ticket_name).join(', ');
      const buyerName = [cached.buyer_name, cached.buyer_last_name].filter(Boolean).join(' ') || cached.buyer_email || 'Неизвестно';

      let orderDate = '—';
      if (cached.nethouse_created_at) {
        orderDate = new Date(cached.nethouse_created_at * 1000).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
      }

      const utmInfo = [cached.utm_source, cached.utm_medium, cached.utm_campaign, cached.utm_term]
        .filter(Boolean).join(' / ');

      const message =
        `🎟 <b>Новый билет VidMK26!</b>\n\n` +
        `👤 <b>${buyerName}</b>\n` +
        `📧 ${cached.buyer_email || '—'}\n` +
        `🏷 <b>${mainTicketNames || '—'}</b>\n` +
        `💰 <b>${fmtPrice(cached.total_amount)}</b>\n` +
        (cached.promo_code ? `🎁 Промокод: <code>${cached.promo_code}</code>\n` : '') +
        (utmInfo ? `📊 UTM: ${utmInfo}\n` : '') +
        `📅 ${orderDate}\n` +
        `🆔 #${cached.order_id}`;

      await sendTelegram(message);
      await base44.asServiceRole.entities.CachedOrder.update(cached.id, { tg_notified: true });
      notified++;
      await sleep(300);
    }

    return Response.json({
      status: 'synced',
      total_orders_in_nethouse: orders.length,
      paid_orders: paidOrders.length,
      created_in_db: created,
      updated_in_db: updated,
      telegram_sent: notified,
      standart_sold: standartSoldCount,
      standart_price: correctPrice,
      message: `Создано: ${created}, обновлено: ${updated}, уведомлений: ${notified}`,
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});