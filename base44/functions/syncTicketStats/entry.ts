import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const EVENT_ID = 135311;

async function getNethouseAccessToken() {
  const refreshToken = Deno.env.get('NETHOUSE_REFRESH_TOKEN');
  const apiToken = Deno.env.get('NETHOUSE_API_TOKEN');
  
  const res = await fetch('https://api.nethouse.ru/v2/auth/access-token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refreshToken, api_token: apiToken })
  });
  
  const data = await res.json();
  return data.access_token;
}

async function getNethouseStats(accessToken) {
  const res = await fetch(`https://api.nethouse.ru/v2/events/${EVENT_ID}/orders?limit=1000`, {
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  return res.json();
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const accessToken = await getNethouseAccessToken();
    const ordersData = await getNethouseStats(accessToken);
    
    if (!ordersData.data || !Array.isArray(ordersData.data)) {
      return Response.json({ error: 'Invalid response from Nethouse' }, { status: 500 });
    }

    // Aggregate by ticket
    const ticketMap = {};
    
    ordersData.data.forEach((order) => {
      if (!order.tickets) return;
      
      order.tickets.forEach((ticket) => {
        const key = ticket.id;
        if (!ticketMap[key]) {
          ticketMap[key] = {
            ticket_id: ticket.id,
            ticket_name: ticket.name,
            price: ticket.price || 0,
            sold_count: 0,
            revenue: 0
          };
        }
        ticketMap[key].sold_count += ticket.count || 1;
        ticketMap[key].revenue += (ticket.price || 0) * (ticket.count || 1);
      });
    });

    const ticketStatsArray = Object.values(ticketMap);

    // Sync to DB - replace all records
    const existing = await base44.asServiceRole.entities.TicketStats.list();
    
    // Delete all
    for (const record of existing) {
      await base44.asServiceRole.entities.TicketStats.delete(record.id);
    }
    
    // Create new
    for (const stats of ticketStatsArray) {
      await base44.asServiceRole.entities.TicketStats.create(stats);
    }

    return Response.json({ 
      status: 'synced',
      count: ticketStatsArray.length,
      tickets: ticketStatsArray 
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});