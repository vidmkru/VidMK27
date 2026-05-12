import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'http://files.vidmk.ru/speakers/';

const SPEAKERS = [
  { key: 'akopov', ext: 'jpg' },
  { key: 'alekseev', ext: 'JPG' },
  { key: 'bear', ext: 'jpg' },
  { key: 'borisova', ext: 'jpg' },
  { key: 'fedorov', ext: 'jpg' },
  { key: 'filippova', ext: 'jpg' },
  { key: 'filonova', ext: 'jpeg' },
  { key: 'ganicheva', ext: 'jpg' },
  { key: 'gracevich', ext: 'jpg' },
  { key: 'ivanov', ext: 'jpg' },
  { key: 'kalinkin', ext: 'jpg' },
  { key: 'kazancev', ext: 'jpg' },
  { key: 'kocharov', ext: 'jpg' },
  { key: 'kornihin', ext: 'jpg' },
  { key: 'krutiy', ext: 'jpg' },
  { key: 'lande', ext: 'jpg' },
  { key: 'lavitan', ext: 'jpg' },
  { key: 'lebedeva', ext: 'jpg' },
  { key: 'lybimova', ext: 'jpg' },
  { key: 'maevsky', ext: 'jpg' },
  { key: 'mafagel', ext: 'jpg' },
  { key: 'matveeva', ext: 'jpg' },
  { key: 'nikulina', ext: 'jpeg' },
  { key: 'pavlyukevich', ext: 'jpg' },
  { key: 'pokrovsky', ext: 'jpg' },
  { key: 'poladzade', ext: 'jpg' },
  { key: 'popov', ext: 'jpg' },
  { key: 'pyrev', ext: 'jpg' },
  { key: 'romanovich', ext: 'jpg' },
  { key: 'rozenblum', ext: 'jpg' },
  { key: 'selyanov', ext: 'jpg' },
  { key: 'sicheva', ext: 'jpg' },
  { key: 'sitkovskaya', ext: 'jpg' },
  { key: 'sober', ext: 'jpg' },
  { key: 'titov', ext: 'jpg' },
  { key: 'vrubiy', ext: 'jpg' },
  { key: 'vulfovich', ext: 'jpg' },
  { key: 'yakunin', ext: 'jpg' },
  { key: 'zubko', ext: 'jpg' },
];

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Get all speakers
    const allSpeakers = await base44.asServiceRole.entities.Speaker.list();

    const results = [];

    for (const { key, ext } of SPEAKERS) {
      const photo_url = `${BASE_URL}${key}.${ext}`;

      // Find speaker by name containing the key (case-insensitive)
      const matched = allSpeakers.filter(s =>
        s.name && s.name.toLowerCase().includes(key.toLowerCase())
      );

      if (matched.length === 0) {
        results.push({ key, status: 'not_found' });
        continue;
      }

      for (const speaker of matched) {
        await base44.asServiceRole.entities.Speaker.update(speaker.id, {
          photo_url,
          is_active: true,
        });
        results.push({ key, name: speaker.name, status: 'updated', photo_url });
      }
    }

    const updated = results.filter(r => r.status === 'updated');
    const notFound = results.filter(r => r.status === 'not_found');

    return Response.json({
      success: true,
      updated_count: updated.length,
      not_found_count: notFound.length,
      updated,
      not_found: notFound,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});