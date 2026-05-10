import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Fetch all Logo records
    const logos = await base44.asServiceRole.entities.Logo.list('', 1000);

    let updated = 0;
    for (const logo of logos) {
      const updates = {};
      let needsUpdate = false;

      // Fix logo_url
      if (logo.logo_url && !logo.logo_url.startsWith('https://')) {
        updates.logo_url = 'https://' + logo.logo_url;
        needsUpdate = true;
      }

      // Fix website_url
      if (logo.website_url && !logo.website_url.startsWith('https://')) {
        updates.website_url = 'https://' + logo.website_url;
        needsUpdate = true;
      }

      if (needsUpdate) {
        await base44.asServiceRole.entities.Logo.update(logo.id, updates);
        updated++;
      }
    }

    return Response.json({
      success: true,
      updated,
      total: logos.length
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});