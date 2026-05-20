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
    // Skip already migrated (city field already set)
    if (city.city) continue;

    const originalName = city.name;
    // Remove "Чат " prefix if already present before setting city
    const cityName = originalName.startsWith('Чат ') ? originalName.slice(4) : originalName;
    const newName = originalName.startsWith('Чат ') ? originalName : `Чат ${originalName}`;

    await base44.asServiceRole.entities.City.update(city.id, {
      city: cityName,
      name: newName,
    });
    updated++;
  }

  return Response.json({ success: true, updated });
});