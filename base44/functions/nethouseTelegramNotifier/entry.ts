import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;
const ENTITY_NAME = 'NotifiedOrder'; // We'll store notified order IDs to avoid duplicates
// Since we can't create entities from here, we use a simple KV approach via base44 entities

async function getToken() {
  const token = Deno.env.get('NETHOUSE_API_TOKEN');
  if (token) return token;
  const refreshToken = Deno.env.get('NETHOUSE_REFRESH_TOKEN');
  const res = await fetch(`${BASE_URL}/refreshToken`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${refreshToken}`, 'Content-Type': 'application/json', 'Accept': 'application/json' },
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
    if (res.status === 429) {
      await sleep(2000 * (i + 1));
      continue;
    }
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Nethouse API error ${res.status}: ${text}`);
    }
    return res.json();
  }
  throw new Error('Nethouse API rate limit exceeded after retries');
}

async function fetchAllPages(path, token) {
  let results = [];
  let cursor = null;
  do {
    const cursorParam = cursor ? `&cursor=${cursor}` : '';
    const data = await nethouseGet(`${path}&limit=100${cursorParam}`, token);
    results = results.concat(data.data || []);
    cursor = data.meta?.next_cursor || null;
    if (cursor) await sleep(500);
  } while (cursor);
  return results;
}

async function sendTelegram(text) {
  const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Telegram error: ${err}`);
  }
  return res.json();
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

    // Load tickets info
    const ticketsData = await nethouseGet(`/tickets?limit=100&event_id=${EVENT_ID}`, token);
    const tickets = ticketsData.data || [];
    const ticketMap = {};
    tickets.forEach(t => { ticketMap[t.id] = t; });

    await sleep(800);

    // Load all paid orders
    const orders = await fetchAllPages(`/orders?event_id=${EVENT_ID}`, token);
    const paidOrders = orders.filter(o => o.status === 2 || o.status_name === 'Завершён');

    await sleep(800);

    // Load order tickets for paid orders
    const orderTickets = await fetchAllPages(`/orderTickets?event_id=${EVENT_ID}`, token);
    const paidOrderIds = new Set(paidOrders.map(o => o.id));

    // Load already notified order IDs from base44 (stored as SalesNotification entity)
    const existingNotifications = await base44.asServiceRole.entities.SalesNotification.list('-created_date', 1000);
    const notifiedIds = new Set(existingNotifications.map(n => n.order_id));

    // Find new paid orders not yet notified
    const newOrders = paidOrders.filter(o => !notifiedIds.has(String(o.id)));

    if (newOrders.length === 0) {
      return Response.json({ status: 'no_new_orders', message: 'Нет новых заказов для уведомления' });
    }

    // Group order tickets by order_id
    const ticketsByOrder = {};
    orderTickets.forEach(ot => {
      if (!paidOrderIds.has(ot.order_id)) return;
      if (!ticketsByOrder[ot.order_id]) ticketsByOrder[ot.order_id] = [];
      ticketsByOrder[ot.order_id].push(ot);
    });

    const sent = [];
    for (const order of newOrders) {
      const ots = ticketsByOrder[order.id] || [];
      const ticketNames = ots.map(ot => ticketMap[ot.ticket_id]?.name || `Билет #${ot.ticket_id}`);
      const totalPrice = ots.reduce((s, ot) => s + (ticketMap[ot.ticket_id]?.price || 0), 0);

      const buyerName = [order.first_name, order.last_name].filter(Boolean).join(' ') || order.email || 'Неизвестно';
      const email = order.email || '—';
      const phone = order.phone || '—';
      const ticketList = ticketNames.length > 0 ? ticketNames.join(', ') : '—';
      const price = totalPrice > 0 ? fmtPrice(totalPrice) : (order.total_price > 0 ? fmtPrice(order.total_price) : '—');

      let orderDate = '—';
      if (order.created_at) {
        const ts = typeof order.created_at === 'number' ? order.created_at * 1000 : Date.parse(order.created_at);
        if (!isNaN(ts)) orderDate = new Date(ts).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
      }

      const message =
        `🎟 <b>Новый билет VidMK26!</b>\n\n` +
        `👤 <b>Участник:</b> ${buyerName}\n` +
        `📧 ${email}\n` +
        `📱 ${phone}\n\n` +
        `🏷 <b>Тариф:</b> ${ticketList}\n` +
        `💰 <b>Стоимость:</b> ${price}\n` +
        `📅 <b>Дата:</b> ${orderDate}\n` +
        `🆔 Заказ #${order.id}`;

      if (!dryRun) {
        await sendTelegram(message);
        await base44.asServiceRole.entities.SalesNotification.create({
          order_id: String(order.id),
          buyer_name: buyerName,
          ticket_type: ticketList,
          price: totalPrice || order.total_price || 0,
          notified_at: new Date().toISOString(),
        });
      }

      sent.push({ order_id: order.id, buyer: buyerName, tickets: ticketList, price });
    }

    return Response.json({
      status: dryRun ? 'dry_run' : 'sent',
      count: sent.length,
      orders: sent,
      message: dryRun
        ? `Dry run: найдено ${sent.length} новых заказов`
        : `Отправлено ${sent.length} уведомлений в Telegram`,
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});