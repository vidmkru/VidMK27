/**
 * nethouseFullSync — полная синхронизация всех заказов из Nethouse в CachedOrder.
 * Вызывается вручную из Admin или по расписанию раз в сутки.
 * После синхронизации — обновляет цену Standart и отправляет Telegram-уведомления.
 */
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;
const STANDART_TICKET_NAME = 'VidMK26 Москва Standart';
const STANDART_BASE_PRICE = 8900;
const STANDART_STEP = 5;
const STANDART_INCREMENT = 100;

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
  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
  });
  if (!res.ok) { const e = await res.text(); throw new Error(`Telegram error: ${e}`); }
}

function fmtPrice(n) {
  return new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const dryRun = body.dry_run === true;

    const token = await getToken();
    const filterParam = `&event_id=${EVENT_ID}`;

    // 1. Загружаем все данные из Nethouse параллельно
    const [tickets, orders, orderTickets] = await Promise.all([
      fetchAllPages('/tickets', token, filterParam),
      fetchAllPages('/orders', token, filterParam),
      fetchAllPages('/orderTickets', token, filterParam),
    ]);

    // Индексы для быстрого доступа
    const ticketMap = {}; // id -> ticket
    tickets.forEach(t => { ticketMap[t.id] = t; });

    const orderTicketsByOrder = {}; // order_id -> [orderTickets]
    orderTickets.forEach(ot => {
      if (!orderTicketsByOrder[ot.order_id]) orderTicketsByOrder[ot.order_id] = [];
      orderTicketsByOrder[ot.order_id].push(ot);
    });

    // 2. Загружаем уже сохранённые заказы из базы
    const existingCached = await base44.asServiceRole.entities.CachedOrder.list('-nethouse_created_at', 2000);
    const existingIds = new Set(existingCached.map(c => c.order_id));

    // 3. Определяем новые оплаченные заказы
    const paidOrders = orders.filter(o => o.is_completed === true && o.is_canceled !== true);
    const newOrders = paidOrders.filter(o => !existingIds.has(o.id));

    // 4. Также обновляем существующие если статус изменился
    const updatedOrders = existingCached.filter(cached => {
      const fresh = orders.find(o => o.id === cached.order_id);
      if (!fresh) return false;
      const freshCompleted = fresh.is_completed === true && fresh.is_canceled !== true;
      return freshCompleted !== cached.is_completed;
    });

    let created = 0;
    let updated = 0;

    if (!dryRun) {
      // Создаём новые
      for (const order of newOrders) {
        const ots = orderTicketsByOrder[order.id] || [];
        const ticketIds = ots.map(ot => ot.ticket_id);
        const ticketNames = ots.map(ot => ticketMap[ot.ticket_id]?.name || `#${ot.ticket_id}`);

        await base44.asServiceRole.entities.CachedOrder.create({
          order_id: order.id,
          event_id: order.event_id || EVENT_ID,
          buyer_name: order.buyer_name || '',
          buyer_email: order.buyer_email || '',
          total_amount: order.total?.amount || 0,
          is_completed: true,
          is_canceled: false,
          ticket_ids: ticketIds,
          ticket_names: ticketNames,
          completed_at: order.completed_at || null,
          nethouse_created_at: order.created_at || null,
        });
        created++;
      }

      // Обновляем изменившиеся
      for (const cached of updatedOrders) {
        const fresh = orders.find(o => o.id === cached.order_id);
        await base44.asServiceRole.entities.CachedOrder.update(cached.id, {
          is_completed: fresh.is_completed === true && fresh.is_canceled !== true,
          is_canceled: fresh.is_canceled === true,
        });
        updated++;
      }
    }

    // 5. Подсчёт статистики из ВСЕХ оплаченных (старых + новых)
    const allPaidOrders = [
      ...existingCached.filter(c => c.is_completed && !c.is_canceled),
      ...(!dryRun ? [] : newOrders.map(o => ({ order_id: o.id, ticket_names: (orderTicketsByOrder[o.id] || []).map(ot => ticketMap[ot.ticket_id]?.name || '') }))),
    ];

    // 6. Считаем Standart для обновления цены
    const standartTicket = tickets.find(t => t.name === STANDART_TICKET_NAME);
    const standartSoldCount = orderTickets.filter(ot => {
      const isPaid = paidOrders.some(o => o.id === ot.order_id);
      return isPaid && ot.ticket_id === standartTicket?.id;
    }).length;

    const correctPrice = STANDART_BASE_PRICE + Math.floor(standartSoldCount / STANDART_STEP) * STANDART_INCREMENT;

    // 7. Обновляем настройки цены
    if (!dryRun && standartTicket) {
      const settings = await base44.asServiceRole.entities.StandartPriceSettings.list();
      if (settings.length > 0) {
        await base44.asServiceRole.entities.StandartPriceSettings.update(settings[0].id, {
          sold_count: standartSoldCount % STANDART_STEP,
          current_price: correctPrice,
        });
      }
    }

    // 8. Telegram-уведомления для новых заказов (если не dry_run)
    const notifiedIds = new Set(
      (await base44.asServiceRole.entities.SalesNotification.list('-created_date', 2000)).map(n => n.order_id)
    );

    const toNotify = newOrders.filter(o => !notifiedIds.has(String(o.id)));
    let notified = 0;

    if (!dryRun) {
      for (const order of toNotify) {
        const ots = orderTicketsByOrder[order.id] || [];
        const ticketNames = ots.map(ot => ticketMap[ot.ticket_id]?.name || `#${ot.ticket_id}`);
        const totalPrice = order.total?.amount || ots.reduce((s, ot) => s + (ticketMap[ot.ticket_id]?.price || 0), 0);
        const buyerName = order.buyer_name || order.buyer_email || 'Неизвестно';

        let orderDate = '—';
        if (order.created_at) {
          orderDate = new Date(order.created_at * 1000).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
        }

        const message =
          `🎟 <b>Новый билет VidMK26!</b>\n\n` +
          `👤 <b>Участник:</b> ${buyerName}\n` +
          `📧 ${order.buyer_email || '—'}\n\n` +
          `🏷 <b>Тариф:</b> ${ticketNames.join(', ') || '—'}\n` +
          `💰 <b>Стоимость:</b> ${fmtPrice(totalPrice)}\n` +
          `📅 <b>Дата:</b> ${orderDate}\n` +
          `🆔 Заказ #${order.id}`;

        await sendTelegram(message);
        await base44.asServiceRole.entities.SalesNotification.create({
          order_id: String(order.id),
          buyer_name: buyerName,
          ticket_type: ticketNames.join(', '),
          price: totalPrice,
          notified_at: new Date().toISOString(),
        });
        notified++;
        await sleep(300);
      }
    }

    return Response.json({
      status: dryRun ? 'dry_run' : 'synced',
      total_orders_in_nethouse: paidOrders.length,
      new_orders_found: newOrders.length,
      created_in_db: created,
      updated_in_db: updated,
      telegram_sent: notified,
      standart_sold: standartSoldCount,
      standart_correct_price: correctPrice,
      standart_current_price_in_nethouse: standartTicket?.price,
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});