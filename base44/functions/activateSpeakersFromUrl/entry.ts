import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Get all speakers (including inactive)
    const allSpeakers = await base44.asServiceRole.entities.Speaker.list(null, 1000);
    const speakersToActivate = allSpeakers.filter(s => s.photo_url && s.photo_url.startsWith('http://files.vidmk.ru/speakers/'));

    // Activate each one
    const results = await Promise.all(
      speakersToActivate.map(speaker =>
        base44.asServiceRole.entities.Speaker.update(speaker.id, { is_active: true })
      )
    );

    return Response.json({
      success: true,
      activated: results.length,
      speakers: speakersToActivate.map(s => ({ id: s.id, name: s.name }))
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});