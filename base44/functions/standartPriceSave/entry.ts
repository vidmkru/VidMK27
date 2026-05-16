import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const body = await req.json().catch(() => ({}));
    const { sold_count, current_price, action } = body;

    // Public read — no auth required
    if (action === 'load') {
      const records = await base44.asServiceRole.entities.StandartPriceSettings.list();
      const record = records.length > 0 ? records[0] : null;
      return Response.json({ status: 'ok', record });
    }

    // All other actions require admin
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (sold_count === undefined || current_price === undefined) {
      return Response.json({ error: 'Missing parameters' }, { status: 400 });
    }

    // Get or create settings record
    const existing = await base44.asServiceRole.entities.StandartPriceSettings.list();
    let record;

    if (existing.length > 0) {
      record = await base44.asServiceRole.entities.StandartPriceSettings.update(existing[0].id, {
        sold_count: Math.round(sold_count),
        current_price: Math.round(current_price),
      });
    } else {
      record = await base44.asServiceRole.entities.StandartPriceSettings.create({
        sold_count: Math.round(sold_count),
        current_price: Math.round(current_price),
      });
    }

    return Response.json({
      status: 'saved',
      record,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});