import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const speakers = await base44.asServiceRole.entities.Speaker.list('', 2000);

    let updated = 0;
    for (const speaker of speakers) {
      if (speaker.photo_url && speaker.photo_url.startsWith('http://')) {
        const newUrl = speaker.photo_url.replace('http://', 'https://');
        await base44.asServiceRole.entities.Speaker.update(speaker.id, { photo_url: newUrl });
        updated++;
      }
    }

    return Response.json({ success: true, updated, total: speakers.length });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});