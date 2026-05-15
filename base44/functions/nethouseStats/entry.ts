import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const TOKEN = Deno.env.get('NETHOUSE_API_TOKEN');

async function nethouseGet(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Accept': 'application/json',
    }
  });
  if (!res.ok) throw new Error(`Nethouse API error: ${res.status} ${await res.text()}`);
  return res.json();
}

async function fetchAllPages(path, filterParam = '') {
  let results = [];
  let cursor = null;
  do {
    const cursorParam = cursor ? `&cursor=${cursor}` : '';
    const data = await nethouseGet(`${path}?limit=100${filterParam}${cursorParam}`);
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

    if (action === 'ping') {
      const data = await nethouseGet('/ping');
      return Response.json({ ping: data });
    }

    if (action === 'events') {
      const data = await nethouseGet('/events');
      return Response.json({ events: data.data || [] });
    }

    if (action === 'stats') {
      const eventId = body.event_id;
      if (!eventId) return Response.json({ error: 'event_id required' }, { status: 400 });

      const filterParam = `&event_id=${eventId}`;

      // Fetch tickets types and orders in parallel
      const [tickets, orders, orderTickets] = await Promise.all([
        fetchAllPages('/tickets', filterParam),
        fetchAllPages('/orders', filterParam),
        fetchAllPages('/orderTickets', filterParam),
      ]);

      // Build ticket type map
      const ticketMap = {};
      tickets.forEach(t => { ticketMap[t.id] = t; });

      // Count by ticket type
      const byTicketType = {};
      orderTickets.forEach(ot => {
        const tid = ot.ticket_id;
        const tname = ticketMap[tid]?.name || `Билет #${tid}`;
        if (!byTicketType[tid]) {
          byTicketType[tid] = {
            ticket_id: tid,
            name: tname,
            price: ticketMap[tid]?.price || 0,
            type: ticketMap[tid]?.type,
            count: 0,
            revenue: 0,
          };
        }
        byTicketType[tid].count += 1;
        byTicketType[tid].revenue += ticketMap[tid]?.price || 0;
      });

      // Order stats
      const totalOrders = orders.length;
      const totalTickets = orderTickets.length;
      const totalRevenue = orders.reduce((sum, o) => sum + (o.total_price || 0), 0);

      // Orders by date
      const byDate = {};
      orders.forEach(o => {
        const date = o.created_at ? o.created_at.slice(0, 10) : 'unknown';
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