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
    const rawName = city.name || '';
    // Strip "Чат " prefix (case-sensitive) to get clean city name
    const cityName = rawName.startsWith('Чат ') ? rawName.slice(4).trim() : rawName.trim();

    // Skip if already correct
    if (city.city === cityName) continue;

    await base44.asServiceRole.entities.City.update(city.id, { city: cityName });
    updated++;
  }

  return Response.json({ success: true, updated });
});