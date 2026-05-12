import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const speakers = await base44.asServiceRole.entities.Speaker.list();

    const rows = [['Имя', 'Роль', 'Фото URL', 'Страница', 'Порядок', 'Активен']];
    for (const s of speakers) {
      rows.push([
        s.name || '',
        (s.role || '').replace(/"/g, '""'),
        s.photo_url || '',
        (s.appearance || []).join(', '),
        s.order || '',
        s.is_active ? 'Да' : 'Нет',
      ]);
    }

    const csv = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n');

    return new Response('\uFEFF' + csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="speakers.csv"',
      },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});