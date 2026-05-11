import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Get all speakers with photo_url and is_active: true
    const speakers = await base44.entities.Speaker.filter({ is_active: true }, null, 1000);
    const speakersWithPhotos = speakers.filter(s => s.photo_url);

    // Deactivate each one
    const results = await Promise.all(
      speakersWithPhotos.map(speaker =>
        base44.entities.Speaker.update(speaker.id, { is_active: false })
      )
    );

    return Response.json({
      success: true,
      deactivated: results.length,
      speakers: speakersWithPhotos.map(s => ({ id: s.id, name: s.name }))
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});