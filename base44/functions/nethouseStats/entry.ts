import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';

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
  // Update the NETHOUSE_API_TOKEN in env is not possible at runtime,
  // so we just return the token from the response
  return data.token;
}

async function nethouseGet(path, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
    }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Nethouse API error: ${res.status} ${text}`);
  }
  return res.json();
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
    const action = body.action || 'stats';

    // Use API token directly; only refresh if it fails
    let token = Deno.env.get('NETHOUSE_API_TOKEN');
    if (!token) {
      token = await getAccessToken();
    }

    if (action === 'events') {
      const data = await nethouseGet('/events', token);
      return Response.json({ events: data.data || [] });
    }

    if (action === 'raw_orders') {
      const eventId = body.event_id;
      const orderId = body.order_id;
      if (orderId) {
        // Детальный просмотр одного заказа
        const [orderRaw, orderTicketsRaw] = await Promise.all([
          nethouseGet(`/orders/${orderId}`, token),
          nethouseGet(`/orderTickets?limit=100&order_id=${orderId}`, token),
        ]);
        return Response.json({ order: orderRaw, orderTickets: orderTicketsRaw });
      }
      const [ordersRaw, ticketsRaw, orderTicketsRaw] = await Promise.all([
        nethouseGet(`/orders?limit=5&event_id=${eventId}`, token),
        nethouseGet(`/tickets?limit=100&event_id=${eventId}`, token),
        nethouseGet(`/orderTickets?limit=10&event_id=${eventId}`, token),
      ]);
      return Response.json({ orders: ordersRaw, tickets: ticketsRaw, orderTickets: orderTicketsRaw });
    }

    if (action === 'tickets_list') {
      const eventId = body.event_id;
      const tickets = await fetchAllPages('/tickets', token, `&event_id=${eventId}`);
      return Response.json({ tickets });
    }

    if (action === 'ping') {
      const data = await nethouseGet('/ping', token);
      return Response.json({ ping: data });
    }

    if (action === 'stats') {
      const eventId = body.event_id;
      if (!eventId) return Response.json({ error: 'event_id required' }, { status: 400 });

      const filterParam = `&event_id=${eventId}`;

      const [tickets, orders, orderTickets] = await Promise.all([
        fetchAllPages('/tickets', token, filterParam),
        fetchAllPages('/orders', token, filterParam),
        fetchAllPages('/orderTickets', token, filterParam),
      ]);

      const ticketMap = {};
      tickets.forEach(t => { ticketMap[t.id] = t; });

      // Only count PAID orders
      const paidOrderIds = new Set(
        orders.filter(o => o.is_completed === true && o.is_canceled !== true).map(o => o.id)
      );

      // orderMap: order_id -> order (для total_price)
      const orderMap = {};
      orders.forEach(o => { orderMap[o.id] = o; });

      // Для каждого заказа собираем позиции, чтобы распределить total_price
      // если в заказе несколько позиций с price=0 (включены в пакет)
      const orderItemsMap = {}; // order_id -> [orderTicket, ...]
      orderTickets.forEach(ot => {
        if (!paidOrderIds.has(ot.order_id)) return;
        if (!orderItemsMap[ot.order_id]) orderItemsMap[ot.order_id] = [];
        orderItemsMap[ot.order_id].push(ot);
      });

      const byTicketType = {};

      // Считаем revenue: сначала пробуем ot.price (цена позиции), иначе ticket.price
      // Если все позиции заказа имеют price=0 — распределяем total_price пропорционально (или поровну)
      paidOrderIds.forEach(orderId => {
        const items = orderItemsMap[orderId] || [];
        if (!items.length) return;

        // Собираем цены позиций
        const itemPrices = items.map(ot => {
          const otPrice = typeof ot.price === 'number' ? ot.price : null;
          const ticketPrice = ticketMap[ot.ticket_id]?.price || 0;
          return otPrice !== null ? otPrice : ticketPrice;
        });

        const sumItemPrices = itemPrices.reduce((s, p) => s + p, 0);
        const orderTotal = orderMap[orderId]?.total_price || 0;

        // Если цены позиций совпадают с total — используем их напрямую
        // Если нет — пробуем распределить orderTotal пропорционально ticket.price
        const useItemPrices = sumItemPrices > 0;

        items.forEach((ot, idx) => {
          const tid = ot.ticket_id;
          const tname = ticketMap[tid]?.name || `Билет #${tid}`;
          const ticketPrice = ticketMap[tid]?.price || 0;

          let itemRevenue = 0;
          if (useItemPrices) {
            itemRevenue = itemPrices[idx];
          } else if (orderTotal > 0 && sumItemPrices === 0) {
            // Все позиции с нулевой ценой — распределяем orderTotal поровну
            itemRevenue = Math.round(orderTotal / items.length);
          }

          if (!byTicketType[tid]) {
            byTicketType[tid] = {
              ticket_id: tid,
              name: tname,
              price: ticketPrice, // базовая цена билета в Nethouse
              is_free: ticketPrice === 0, // бесплатный ли билет по прайсу
              count: 0,
              revenue: 0,
            };
          }
          byTicketType[tid].count += 1;
          byTicketType[tid].revenue += itemRevenue;
        });
      });

      const paidOrders = orders.filter(o => o.is_completed === true && o.is_canceled !== true);
      const totalOrders = paidOrders.length;
      const totalTickets = Object.values(byTicketType).reduce((s, t) => s + t.count, 0);
      const totalRevenue = Object.values(byTicketType).reduce((sum, t) => sum + t.revenue, 0);

      const byDate = {};
      paidOrders.forEach(o => {
        let date = 'unknown';
        if (o.created_at) {
          const ts = typeof o.created_at === 'number' ? o.created_at * 1000 : Date.parse(o.created_at);
          if (!isNaN(ts)) {
            date = new Date(ts).toISOString().slice(0, 10);
          }
        }
        if (!byDate[date]) byDate[date] = { date, orders: 0, revenue: 0 };
        byDate[date].orders += 1;
        byDate[date].revenue += o.total_price || 0;
      });
      const byDateArr = Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));

      return Response.json({
        event_id: eventId,
        summary: { totalOrders, totalTickets, totalRevenue },
        byTicketType: Object.values(byTicketType),
        byDate: byDateArr,
      });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});