import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const apiKey = Deno.env.get("YANDEX_MAPS_API_KEY");
    if (!apiKey) {
      return Response.json({ error: "API key not set" }, { status: 500 });
    }
    return Response.json({ apiKey });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});