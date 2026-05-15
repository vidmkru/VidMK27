import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;
const STANDART_TICKET_NAME = "VidMK26 Москва Standart";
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
  if (!res.ok) throw new Error(`Token refresh failed`);
  const data = await res.json();
  return data.token;
}

async function nethouseGet(path, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Nethouse API error ${res.status}`);
  return res.json();
}

async function nethousePatch(path, token, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'PATCH',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Nethouse API error ${res.status}`);
  return res.json();
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    
    // Fetch saved settings from base44
    const settings = await base44.asServiceRole.entities.StandartPriceSettings.list();
    if (!settings.length) {
      return Response.json({ status: 'no_settings' });
    }

    const { sold_count, current_price } = settings[0];
    
    // Fetch Standart ticket stats from Nethouse
    const token = await getToken();
    const ordersRes = await nethouseGet(`/orders?event_id=${EVENT_ID}&limit=1000`, token);
    const orders = ordersRes.data || [];
    const paidOrders = orders.filter(o => o.status === 2 || o.status_name === 'Завершён');
    
    await new Promise(r => setTimeout(r, 500));
    
    const ticketsRes = await nethouseGet(`/orderTickets?event_id=${EVENT_ID}&limit=1000`, token);
    const orderTickets = ticketsRes.data || [];
    
    const standartCount = orderTickets.filter(ot => {
      const order = orders.find(o => o.id === ot.order_id);
      return order && (order.status === 2 || order.status_name === 'Завершён');
    }).length;

    // Check if we reached next step
    const soldInCurrentStep = standartCount % STANDART_STEP;
    
    if (soldInCurrentStep === 0 && standartCount > 0) {
      // Time to increase price
      const newPrice = current_price + STANDART_INCREMENT;
      
      // Update settings
      await base44.asServiceRole.entities.StandartPriceSettings.update(settings[0].id, {
        sold_count: standartCount,
        current_price: newPrice,
      });
      
      // Update Nethouse ticket price
      const ticketsListRes = await nethouseGet(`/tickets?event_id=${EVENT_ID}&limit=100`, token);
      const standartTicket = (ticketsListRes.data || []).find(t => t.name === STANDART_TICKET_NAME);
      
      if (standartTicket) {
        await nethousePatch(`/tickets/${standartTicket.id}`, token, { price: newPrice });
        return Response.json({
          status: 'updated',
          message: `Цена повышена до ${newPrice} ₽`,
          standartCount,
          newPrice,
        });
      }
    }

    return Response.json({
      status: 'no_change',
      standartCount,
      currentPrice: current_price,
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});