/**
 * nethouseWebhook — принимает POST-вебхуки от Nethouse при каждой новой оплате.
 * URL этой функции нужно указать в Nethouse → Приложения → Webhooks.
 *
 * При получении вебхука:
 * 1. Сохраняет заказ в CachedOrder (дедупликация по order_id)
 * 2. Отправляет Telegram-уведомление (флаг tg_notified)
 * 3. Обновляет цену Standart если нужно
 */
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;
const STANDART_TICKET_NAME = 'VidMK26 Москва Standart';
const STANDART_BASE_PRICE = 8900;
const STANDART_STEP = 5;
const STANDART_INCREMENT = 100;

const OPTION_KEYWORDS = [
  'AfterParty', 'After Party', 'Afterparty',
  'Ротация', 'ротация', 'QR', 'визитк',
  'Обед', 'обед', 'lunch', 'Lunch',
  'Запис', 'запис', 'Recording', 'recording',
  'Шоурил', 'шоурил', 'showreel',
];

function isOption(name) {
  return OPTION_KEYWORDS.some(kw => name.includes(kw));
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

async function nethouseGet(path, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
  });
  if (!res.ok) { const t = await res.text(); throw new Error(`Nethouse ${res.status}: ${t}`); }
  return res.json();
}

async function nethousePatch(path, token, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'PATCH',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, status: res.status };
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

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const secret = url.searchParams.get('secret');
  const expectedSecret = Deno.env.get('NETHOUSE_WEBHOOK_SECRET');

  let payload = null;
  try {
    const text = await req.text();
    payload = JSON.parse(text);
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Режим теста: вызов через Base44 SDK от имени admin (без secret в URL)
  if (payload._test === true) {
    const { createClientFromRequest } = await import('npm:@base44/sdk@0.8.25');
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    delete payload._test;
    try {
      await processWebhook(payload);
      return Response.json({ ok: true, test: true, message: 'Тест выполнен. Проверь Telegram и базу данных.' });
    } catch (e) {
      return Response.json({ ok: false, error: e.message }, { status: 500 });
    }
  }

  // Обычный вебхук от Nethouse — проверяем secret
  if (expectedSecret && secret !== expectedSecret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  processWebhook(payload).catch(e => console.error('Webhook error:', e.message));
  return Response.json({ ok: true });
});

async function processWebhook(payload) {
  const orderId = payload.id || payload.order_id || payload.orderId;
  if (!orderId) {
    console.error('Webhook: no order ID', JSON.stringify(payload));
    return;
  }

  const isCompleted =
    payload.is_completed === true ||
    payload.statusId === 2 ||
    payload.status === 2 ||
    (payload.statusText && payload.statusText.includes('Завершён')) ||
    (payload.status_name && payload.status_name.includes('Завершён'));

  if (!isCompleted) {
    console.log(`Webhook: order #${orderId} not completed, skipping`);
    return;
  }

  const { createClient } = await import('npm:@base44/sdk@0.8.25');
  const base44 = createClient({ appId: Deno.env.get('BASE44_APP_ID'), serviceRole: true });

  // Дедупликация
  const existing = await base44.entities.CachedOrder.filter({ order_id: orderId });
  if (existing.length > 0) {
    console.log(`Webhook: order #${orderId} already cached`);
    return;
  }

  const token = await getToken();

  // Загружаем детали заказа
  const [orderRes, orderTicketsRes, ticketsRes] = await Promise.all([
    nethouseGet(`/orders/${orderId}`, token),
    nethouseGet(`/orderTickets?limit=100&order_id=${orderId}`, token),
    nethouseGet(`/tickets?limit=100&event_id=${EVENT_ID}`, token),
  ]);

  const order = orderRes.data || orderRes;
  const orderTickets = orderTicketsRes.data || [];
  const allTickets = ticketsRes.data || [];
  const ticketMap = {};
  allTickets.forEach(t => { ticketMap[t.id] = t; });

  // Формируем массив позиций
  const tickets = orderTickets.map(ot => ({
    ticket_id: ot.ticket_id,
    ticket_name: ticketMap[ot.ticket_id]?.name || `#${ot.ticket_id}`,
    price: typeof ot.price === 'number' ? ot.price : (ticketMap[ot.ticket_id]?.price || 0),
    is_option: isOption(ticketMap[ot.ticket_id]?.name || ''),
  }));

  const mainTickets = tickets.filter(t => !t.is_option);
  const mainTicketNames = mainTickets.map(t => t.ticket_name).join(', ');

  const buyerName = payload.buyer_name || order.buyer_name || '';
  const buyerEmail = payload.buyer_email || order.buyer_email || '';
  const totalAmount = payload.total?.amount || payload.total_price || order.total_price ||
    tickets.reduce((s, t) => s + t.price, 0);

  // Поля покупателя из order
  const buyerPhone = order.buyer_phone || '';
  const buyerTelegram = order.buyer_telegram || '';
  const buyerCity = order.buyer_city || '';
  const paymentMethod = order.payment_method || '';
  const promoCode = order.promo_code || order.promocode || '';
  const promoDiscount = order.promo_discount || order.discount || 0;

  await base44.entities.CachedOrder.create({
    order_id: orderId,
    event_id: EVENT_ID,
    buyer_name: buyerName,
    buyer_email: buyerEmail,
    buyer_phone: buyerPhone,
    buyer_telegram: buyerTelegram,
    buyer_city: buyerCity,
    total_amount: totalAmount,
    payment_method: paymentMethod,
    promo_code: promoCode,
    promo_discount: promoDiscount,
    is_completed: true,
    is_canceled: false,
    tickets,
    tg_notified: false,
    completed_at: payload.completed_at || order.completed_at || Math.floor(Date.now() / 1000),
    nethouse_created_at: payload.created_at || order.created_at || Math.floor(Date.now() / 1000),
  });

  console.log(`Webhook: saved order #${orderId}: ${mainTicketNames}`);

  // Telegram
  const orderDate = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
  const message =
    `🎟 <b>Новый билет VidMK26!</b>\n\n` +
    `👤 <b>${buyerName || buyerEmail || 'Неизвестно'}</b>\n` +
    `📧 ${buyerEmail || '—'}\n` +
    `🏷 <b>${mainTicketNames || '—'}</b>\n` +
    `💰 <b>${fmtPrice(totalAmount)}</b>\n` +
    (promoCode ? `🎁 Промокод: <code>${promoCode}</code>\n` : '') +
    `📅 ${orderDate}\n` +
    `🆔 #${orderId}`;

  await sendTelegram(message);

  // Отмечаем что уведомление отправлено
  const saved = await base44.entities.CachedOrder.filter({ order_id: orderId });
  if (saved.length > 0) {
    await base44.entities.CachedOrder.update(saved[0].id, { tg_notified: true });
  }

  // Обновляем цену Standart
  const standartTicket = allTickets.find(t => t.name === STANDART_TICKET_NAME);
  if (!standartTicket) return;

  const allOrders = await base44.entities.CachedOrder.filter({ is_completed: true });
  const standartSoldCount = allOrders.filter(c =>
    Array.isArray(c.tickets) && c.tickets.some(t => t.ticket_name === STANDART_TICKET_NAME && !t.is_option)
  ).length;

  const correctPrice = STANDART_BASE_PRICE + Math.floor(standartSoldCount / STANDART_STEP) * STANDART_INCREMENT;

  const settings = await base44.entities.StandartPriceSettings.list();
  if (settings.length > 0) {
    await base44.entities.StandartPriceSettings.update(settings[0].id, {
      sold_count: standartSoldCount,
      current_price: correctPrice,
    });
  }

  if (standartTicket.price !== correctPrice) {
    await nethousePatch(`/tickets/${standartTicket.id}`, token, { price: correctPrice });
    console.log(`Webhook: Standart price → ${correctPrice} ₽ (sold: ${standartSoldCount})`);
  }
}