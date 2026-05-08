import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// This function downloads speaker photos from base44.app and re-uploads them
// to get media.base44.com URLs via the public upload endpoint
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

    // Extract filename from URL
    const filename = oldUrl.split('/').pop() || 'photo.jpg';
    const ext = filename.split('.').pop().toLowerCase();
    const mimeMap = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
    const mime = mimeMap[ext] || 'image/jpeg';

    // Download the image bytes
    const imgRes = await fetch(oldUrl);
    if (!imgRes.ok) {
      results.push({ name: speaker.name, status: 'error', error: `fetch ${imgRes.status}` });
      continue;
    }
    const bytes = await imgRes.arrayBuffer();

    // Upload directly to media.base44.com public upload endpoint
    const appId = Deno.env.get('BASE44_APP_ID');
    const formData = new FormData();
    formData.append('file', new Blob([bytes], { type: mime }), filename);

    const uploadRes = await fetch(`https://media.base44.com/upload/public/${appId}`, {
      method: 'POST',
      body: formData,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      results.push({ name: speaker.name, status: 'error', error: `upload ${uploadRes.status}: ${errText}` });
      continue;
    }

    const uploadData = await uploadRes.json();
    const newUrl = uploadData.url || uploadData.file_url;

    if (!newUrl) {
      results.push({ name: speaker.name, status: 'error', error: 'no url in response', response: uploadData });
      continue;
    }

    await base44.asServiceRole.entities.Speaker.update(speaker.id, { photo_url: newUrl });
    results.push({ name: speaker.name, status: 'migrated', old: oldUrl, new: newUrl });
  }

  return Response.json({ results });
});