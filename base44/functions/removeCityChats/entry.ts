import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  const user = await base44.auth.me();
  if (user?.role !== 'admin') {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  const cities = await base44.asServiceRole.entities.City.list('name', 200);
  let updated = 0;

  for (const city of cities) {
    if (!('chats' in city)) continue;
    const { chats, ...rest } = city;
    await base44.asServiceRole.entities.City.update(city.id, { chats: null });
    updated++;
  }

  return Response.json({ success: true, updated });
});