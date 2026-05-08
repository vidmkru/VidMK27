import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  const user = await base44.auth.me();
  if (user?.role !== 'admin') {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  const speakers = await base44.asServiceRole.entities.Speaker.list();
  const results = [];

  for (const speaker of speakers) {
    const oldUrl = speaker.photo_url;
    if (!oldUrl || oldUrl.includes('media.base44.com')) {
      results.push({ name: speaker.name, status: 'skipped' });
      continue;
    }

    const filename = oldUrl.split('/').pop() || 'photo.jpg';
    const ext = filename.split('.').pop().toLowerCase();
    const mimeMap = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
    const mime = mimeMap[ext] || 'image/jpeg';

    // Download
    const imgRes = await fetch(oldUrl);
    if (!imgRes.ok) {
      results.push({ name: speaker.name, status: 'error', error: `download ${imgRes.status}` });
      continue;
    }
    const bytes = await imgRes.arrayBuffer();
    const file = new File([bytes], filename, { type: mime });

    // Upload via Base44 SDK integration (goes to media.base44.com)
    const uploadResult = await base44.asServiceRole.integrations.Core.UploadFile({ file });
    const newUrl = uploadResult.file_url;

    if (!newUrl) {
      results.push({ name: speaker.name, status: 'error', error: 'no url returned', uploadResult });
      continue;
    }

    await base44.asServiceRole.entities.Speaker.update(speaker.id, { photo_url: newUrl });
    results.push({ name: speaker.name, status: 'migrated', old: oldUrl, new: newUrl });
  }

  return Response.json({ results });
});