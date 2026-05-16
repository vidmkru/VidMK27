/**
 * nethouseWebhook — принимает POST-вебхуки от Nethouse при каждой новой оплате.
 * URL этой функции нужно указать в Nethouse → Приложения → Webhooks.
 * 
 * При получении вебхука:
 * 1. Сохраняет заказ в CachedOrder
 * 2. Обновляет цену Standart если нужно
 * 3. Отправляет Telegram-уведомление
 * 
 * Nethouse отправляет вебхук в течение ~2 минут после оплаты.
 * Таймаут на ответ — 5 секунд (отвечаем быстро, обработку делаем async).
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
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { ok: res.ok, status: res.status, body: json || text };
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
  // Отвечаем Nethouse сразу (у них таймаут 5 сек), обработку делаем асинхронно
  // Используем service role — нет app user в вебхуке
  
  // Проверяем shared secret для безопасности
  const url = new URL(req.url);
  const secret = url.searchParams.get('secret');
  const expectedSecret = Deno.env.get('NETHOUSE_WEBHOOK_SECRET');
  if (expectedSecret && secret !== expectedSecret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let payload = null;
  try {
    const text = await req.text();
    payload = JSON.parse(text);
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Запускаем обработку в фоне, отвечаем сразу
  processWebhook(payload).catch(e => console.error('Webhook processing error:', e.message));

  return Response.json({ ok: true, received: true });
});

async function processWebhook(payload) {
  // Nethouse присылает данные заказа напрямую
  // Формат: { id, statusId, statusText, buyer_name, buyer_email, total, tickets: [...], ... }
  // Либо более старый формат с полями order_id, orderId и т.д.
  
  const orderId = payload.id || payload.order_id || payload.orderId;
  if (!orderId) {
    console.error('Webhook: no order ID in payload', JSON.stringify(payload));
    return;
  }

  // Проверяем что это оплаченный заказ
  // statusId=2 или is_completed=true или statusText содержит "Завершён"
  const isCompleted = 
    payload.is_completed === true ||
    payload.statusId === 2 ||
    payload.status === 2 ||
    (payload.statusText && payload.statusText.includes('Завершён')) ||
    (payload.status_name && payload.status_name.includes('Завершён'));

  if (!isCompleted) {
    console.log(`Webhook: order #${orderId} not completed (status: ${payload.statusId || payload.status}), skipping`);
    return;
  }

  // Инициализируем SDK в service role для работы без пользователя
  const base44ServiceUrl = `https://api.base44.com`;
  const appId = Deno.env.get('BASE44_APP_ID');

  // Используем прямой импорт SDK
  const { createClient } = await import('npm:@base44/sdk@0.8.25');
  const base44 = createClient({ appId, serviceRole: true });

  // Проверяем — не сохраняли ли уже этот заказ
  const existing = await base44.entities.CachedOrder.filter({ order_id: orderId });
  if (existing.length > 0) {
    console.log(`Webhook: order #${orderId} already cached, skipping`);
    return;
  }

  // Получаем детали заказа из Nethouse API для точных данных о билетах
  const token = await getToken();
  
  // Загружаем orderTickets для этого заказа
  const [orderTicketsRes, ticketsRes] = await Promise.all([
    nethouseGet(`/orderTickets?limit=100&order_id=${orderId}`, token),
    nethouseGet(`/tickets?limit=100&event_id=${EVENT_ID}`, token),
  ]);

  const orderTickets = orderTicketsRes.data || [];
  const tickets = ticketsRes.data || [];
  const ticketMap = {};
  tickets.forEach(t => { ticketMap[t.id] = t; });

  const ticketIds = orderTickets.map(ot => ot.ticket_id);
  const ticketNames = orderTickets.map(ot => ticketMap[ot.ticket_id]?.name || `#${ot.ticket_id}`);

  const buyerName = payload.buyer_name || payload.name || '';
  const buyerEmail = payload.buyer_email || payload.email || '';
  const totalAmount = payload.total?.amount || payload.total_price || 
    orderTickets.reduce((s, ot) => s + (ticketMap[ot.ticket_id]?.price || 0), 0);

  // Сохраняем в базу
  await base44.entities.CachedOrder.create({
    order_id: orderId,
    event_id: EVENT_ID,
    buyer_name: buyerName,
    buyer_email: buyerEmail,
    total_amount: totalAmount,
    is_completed: true,
    is_canceled: false,
    ticket_ids: ticketIds,
    ticket_names: ticketNames,
    completed_at: payload.completed_at || Math.floor(Date.now() / 1000),
    nethouse_created_at: payload.created_at || Math.floor(Date.now() / 1000),
  });

  console.log(`Webhook: saved order #${orderId} with tickets: ${ticketNames.join(', ')}`);

  // Telegram-уведомление (проверяем дубли)
  const notified = await base44.entities.SalesNotification.filter({ order_id: String(orderId) });
  if (notified.length === 0) {
    let orderDate = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
    if (payload.created_at) {
      orderDate = new Date(payload.created_at * 1000).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
    }

    const message =
      `🎟 <b>Новый билет VidMK26!</b>\n\n` +
      `👤 <b>Участник:</b> ${buyerName || buyerEmail || 'Неизвестно'}\n` +
      `📧 ${buyerEmail || '—'}\n\n` +
      `🏷 <b>Тариф:</b> ${ticketNames.join(', ') || '—'}\n` +
      `💰 <b>Стоимость:</b> ${fmtPrice(totalAmount)}\n` +
      `📅 <b>Дата:</b> ${orderDate}\n` +
      `🆔 Заказ #${orderId}`;

    await sendTelegram(message);
    await base44.entities.SalesNotification.create({
      order_id: String(orderId),
      buyer_name: buyerName,
      ticket_type: ticketNames.join(', '),
      price: totalAmount,
      notified_at: new Date().toISOString(),
    });
  }

  // Обновляем цену Standart
  const standartTicket = tickets.find(t => t.name === STANDART_TICKET_NAME);
  if (!standartTicket) return;

  // Считаем все проданные Standart из базы
  const allCached = await base44.entities.CachedOrder.filter({ is_completed: true });
  const standartSoldCount = allCached.filter(c => 
    Array.isArray(c.ticket_ids) && c.ticket_ids.includes(standartTicket.id)
  ).length;

  const correctPrice = STANDART_BASE_PRICE + Math.floor(standartSoldCount / STANDART_STEP) * STANDART_INCREMENT;
  
  // Обновляем настройки
  const settings = await base44.entities.StandartPriceSettings.list();
  if (settings.length > 0 && settings[0].current_price !== correctPrice) {
    await base44.entities.StandartPriceSettings.update(settings[0].id, {
      sold_count: standartSoldCount % STANDART_STEP,
      current_price: correctPrice,
    });

    // Обновляем цену в Nethouse если изменилась
    if (standartTicket.price !== correctPrice) {
      await nethousePatch(`/tickets/${standartTicket.id}`, token, { price: correctPrice });
      console.log(`Webhook: Standart price updated to ${correctPrice} ₽ (sold: ${standartSoldCount})`);
    }
  }
}