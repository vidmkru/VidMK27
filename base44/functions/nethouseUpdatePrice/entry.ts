import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;
const STANDART_TICKET_NAME = 'VidMK26 Москва Standart';
const STANDART_BASE_PRICE = 8900;
const STANDART_STEP = 5;
const STANDART_INCREMENT = 100;

async function getAccessToken() {
  const refreshToken = Deno.env.get('NETHOUSE_REFRESH_TOKEN');
  const res = await fetch(`${BASE_URL}/refreshToken`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${refreshToken}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token refresh failed: ${res.status} ${text}`);
  }
  const data = await res.json();
  return data.token;
}

async function nethouseGet(path, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GET ${path} failed: ${res.status} ${text}`);
  }
  return res.json();
}

async function nethousePatch(path, token, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, ok: res.ok, body: json || text };
}

async function fetchAllPages(path, token, filterParam = '') {
  let results = [];
  let cursor = null;
  do {
    const cursorParam = cursor ? `&cursor=${cursor}` : '';
    const data = await nethouseGet(`${path}?limit=100${filterParam}${cursorParam}`, token);
    results = results.concat(data.data || []);
    cursor = data.meta?.next_cursor || null;
  } while (cursor);
  return results;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const dryRun = body.dry_run !== false; // по умолчанию dry_run=true для безопасности

    let token = Deno.env.get('NETHOUSE_API_TOKEN');
    if (!token) token = await getAccessToken();

    const filterParam = `&event_id=${EVENT_ID}`;

    // 1. Получить все tickets и orderTickets
    const [tickets, orders, orderTickets] = await Promise.all([
      fetchAllPages('/tickets', token, filterParam),
      fetchAllPages('/orders', token, filterParam),
      fetchAllPages('/orderTickets', token, filterParam),
    ]);

    // 2. Найти Standart билет
    const standartTicket = tickets.find(t => t.name === STANDART_TICKET_NAME);
    if (!standartTicket) {
      return Response.json({ error: `Ticket "${STANDART_TICKET_NAME}" not found` }, { status: 404 });
    }

    // 3. Считать количество проданных Standart (только оплаченные)
    const paidOrderIds = new Set(
      orders.filter(o => o.status === 2 || o.status_name === 'Завершён').map(o => o.id)
    );
    const soldCount = orderTickets.filter(
      ot => ot.ticket_id === standartTicket.id && paidOrderIds.has(ot.order_id)
    ).length;

    // 4. Вычислить нужную цену
    const correctPrice = STANDART_BASE_PRICE + Math.floor(soldCount / STANDART_STEP) * STANDART_INCREMENT;
    const currentPrice = standartTicket.price;

    if (correctPrice === currentPrice) {
      return Response.json({
        status: 'no_change',
        message: `Цена уже актуальна: ${currentPrice} ₽`,
        sold: soldCount,
        current_price: currentPrice,
        correct_price: correctPrice,
      });
    }

    if (dryRun) {
      return Response.json({
        status: 'dry_run',
        message: `Dry run: цена изменится с ${currentPrice} ₽ на ${correctPrice} ₽`,
        sold: soldCount,
        current_price: currentPrice,
        correct_price: correctPrice,
        ticket_id: standartTicket.id,
      });
    }

    // 5. Обновить цену через PATCH /tickets/{id}
    const patchResult = await nethousePatch(`/tickets/${standartTicket.id}`, token, {
      price: correctPrice,
    });

    return Response.json({
      status: patchResult.ok ? 'updated' : 'error',
      message: patchResult.ok
        ? `Цена обновлена: ${currentPrice} ₽ → ${correctPrice} ₽`
        : `Ошибка обновления цены`,
      sold: soldCount,
      current_price: currentPrice,
      correct_price: correctPrice,
      ticket_id: standartTicket.id,
      api_response: patchResult,
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});