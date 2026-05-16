/**
 * testWebhook — имитирует вебхук от Nethouse для проверки интеграции.
 * Только для админов.
 */
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { createClient } from 'npm:@base44/sdk@0.8.25';

const BASE_URL = 'https://events.nethouse.ru/api/public/v1';
const EVENT_ID = 135311;

async function sendTelegram(text) {
  const botToken = Deno.env.get('TELEGRAM_BOT_TOKEN');
  const chatId = Deno.env.get('TELEGRAM_CHAT_ID');
  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
  });
  return res.json();
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const results = {};

    // 1. Проверяем Nethouse API
    try {
      const token = Deno.env.get('NETHOUSE_API_TOKEN');
      const res = await fetch(`${BASE_URL}/events/${EVENT_ID}`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
      });
      const data = await res.json();
      results.nethouse_api = res.ok
        ? { ok: true, event_name: data.data?.name || data.name || 'OK' }
        : { ok: false, error: `HTTP ${res.status}` };
    } catch (e) {
      results.nethouse_api = { ok: false, error: e.message };
    }

    // 2. Проверяем Telegram бота
    try {
      const tgRes = await sendTelegram(
        `🧪 <b>Тест вебхука VidMK26</b>\n\nЭто тестовое сообщение из админ-панели.\n✅ Telegram-интеграция работает!`
      );
      results.telegram = tgRes.ok
        ? { ok: true, message_id: tgRes.result?.message_id }
        : { ok: false, error: tgRes.description };
    } catch (e) {
      results.telegram = { ok: false, error: e.message };
    }

    // 3. Проверяем доступ к БД
    try {
      const base44sr = createClient({ appId: Deno.env.get('BASE44_APP_ID'), serviceRole: true });
      const orders = await base44sr.entities.CachedOrder.list('-created_date', 1);
      results.database = { ok: true, cached_orders_exist: orders.length > 0 };
    } catch (e) {
      results.database = { ok: false, error: e.message };
    }

    // 4. Проверяем секрет вебхука
    results.webhook_secret = Deno.env.get('NETHOUSE_WEBHOOK_SECRET')
      ? { ok: true, note: 'Секрет установлен' }
      : { ok: false, note: 'Секрет НЕ установлен — вебхук доступен без защиты!' };

    const allOk = Object.values(results).every(r => r.ok);

    return Response.json({
      ok: allOk,
      results,
      summary: allOk
        ? '✅ Все проверки пройдены — вебхук готов к работе'
        : '⚠️ Есть проблемы, смотри results',
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});