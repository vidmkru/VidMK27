import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";

const EVENT_ID = 135311;

const MAIN_TICKET_NAMES = [
  "ONE DAY",
  "VidMK26 Москва Online",
  "VidMK26 Москва Standart",
  "VidMK26 Москва PRO",
  "VIP",
];

function fmt(n) {
  return new Intl.NumberFormat("ru-RU").format(n);
}
function fmtRub(n) {
  return new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(n);
}

export default function Admin() {
  const [authChecked, setAuthChecked] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);
  const [syncResult, setSyncResult] = useState(null);
  const navigate = useNavigate();

  // Price settings
  const [manualSoldCount, setManualSoldCount] = useState(0);
  const [manualCurrentPrice, setManualCurrentPrice] = useState(8900);
  const [savingPrice, setSavingPrice] = useState(false);
  const [priceMsg, setPriceMsg] = useState(null);

  // TG notifier
  const [tgLoading, setTgLoading] = useState(false);
  const [tgResult, setTgResult] = useState(null);

  // Webhook test
  const [webhookTesting, setWebhookTesting] = useState(false);
  const [webhookResult, setWebhookResult] = useState(null);

  const runWebhookTest = async () => {
    setWebhookTesting(true);
    setWebhookResult(null);
    try {
      const res = await base44.functions.invoke("testWebhook", {});
      setWebhookResult(res.data);
    } catch (e) {
      setWebhookResult({ ok: false, summary: "❌ " + e.message });
    }
    setWebhookTesting(false);
  };

  useEffect(() => {
    base44.auth.me().then((user) => {
      if (!user || user.role !== "admin") {
        navigate("/");
        return;
      }
      setAuthChecked(true);
      loadPriceSettings();
    }).catch(() => navigate("/"));
  }, []);

  const loadPriceSettings = async () => {
    try {
      const res = await base44.functions.invoke("standartPriceSave", { action: "load" });
      if (res.data?.record) {
        setManualSoldCount(res.data.record.sold_count || 0);
        setManualCurrentPrice(res.data.record.current_price || 8900);
      }
    } catch {}
  };

  const syncFromNethouse = async () => {
    setSyncing(true);
    setSyncResult(null);
    setError(null);
    try {
      const res = await base44.functions.invoke("nethouseFullSync", {});
      setSyncResult(res.data);
      await loadStats();
    } catch (e) {
      setError(e.message || "Ошибка синхронизации");
    }
    setSyncing(false);
  };

  const loadStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await base44.functions.invoke("nethouseStats", { action: "stats", event_id: EVENT_ID });
      setData(res.data);
    } catch (e) {
      setError(e.message || "Ошибка загрузки");
    }
    setLoading(false);
  };

  const savePriceSettings = async () => {
    setSavingPrice(true);
    try {
      await base44.functions.invoke("standartPriceSave", {
        sold_count: manualSoldCount,
        current_price: manualCurrentPrice,
      });
      setPriceMsg("✅ Сохранено");
      setTimeout(() => setPriceMsg(null), 3000);
    } catch (e) {
      setPriceMsg("❌ " + e.message);
    }
    setSavingPrice(false);
  };

  const runTgNotifier = async (dryRun = false) => {
    setTgLoading(true);
    setTgResult(null);
    try {
      const res = await base44.functions.invoke("nethouseTelegramNotifier", { dry_run: dryRun });
      setTgResult(res.data);
    } catch (e) {
      setTgResult({ error: e.message });
    }
    setTgLoading(false);
  };

  const testWebhook = async () => {
    setWebhookTesting(true);
    setWebhookResult(null);
    try {
      // Тестовый payload — имитирует вебхук от Nethouse с фиктивным order_id
      const testPayload = {
        id: 9999999,
        buyer_name: "Тест",
        buyer_last_name: "Вебхука",
        buyer_email: "test@vidmk.ru",
        buyer_phone: "+79001234567",
        total_price: 1,
        is_completed: true,
        is_canceled: false,
        created_at: Math.floor(Date.now() / 1000),
        completed_at: Math.floor(Date.now() / 1000),
      };
      const secret = prompt("Введи значение NETHOUSE_WEBHOOK_SECRET:");
      if (!secret) { setWebhookTesting(false); return; }
      const res = await fetch(
        `https://api.base44.com/api/apps/69f8e73a2f1a54fb3f38d2aa/functions/nethouseWebhook?secret=${encodeURIComponent(secret)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(testPayload),
        }
      );
      const json = await res.json();
      setWebhookResult({ ok: res.ok, status: res.status, data: json });
    } catch (e) {
      setWebhookResult({ ok: false, data: { error: e.message } });
    }
    setWebhookTesting(false);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const { summary, byTicketType } = data || {};

  const isOption = (t) => t.is_free || !MAIN_TICKET_NAMES.includes(t.name);
  const mainTickets = byTicketType ? byTicketType.filter(t => !isOption(t)) : [];
  const options = byTicketType ? byTicketType.filter(t => isOption(t)) : [];
  const mainPaid = mainTickets.filter(t => t.price > 0 || t.revenue > 0);
  const mainFree = mainTickets.filter(t => t.price === 0 && t.revenue === 0);
  const totalOptionsCount = options.reduce((s, t) => s + t.count, 0);

  return (
    <div className="min-h-screen bg-black text-white font-text">
      {/* Header */}
      <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur z-10">
        <div className="flex items-center gap-4">
          <a href="/creators" className="text-white/40 hover:text-primary text-sm transition-colors">← VidMK26</a>
          <h1 className="font-display text-xl font-black uppercase tracking-tight">
            Статистика <span className="text-primary">продаж</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          <button
            onClick={syncFromNethouse}
            disabled={syncing}
            className="text-sm font-bold text-black bg-primary hover:bg-yellow-300 transition-colors px-4 py-2 rounded-full disabled:opacity-40 flex items-center gap-2"
          >
            {syncing ? (
              <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Синхронизация...</>
            ) : "⬇️ Выгрузить из Nethouse"}
          </button>

          {data && (
            <button
              onClick={loadStats}
              disabled={loading}
              className="text-xs text-white/40 hover:text-primary transition-colors border border-white/10 hover:border-primary/40 px-3 py-1.5 rounded-full disabled:opacity-40"
            >
              {loading ? "..." : "↻ Обновить"}
            </button>
          )}

          <button
            onClick={() => runTgNotifier(true)}
            disabled={tgLoading}
            className="text-xs text-white/40 hover:text-blue-400 transition-colors border border-white/10 hover:border-blue-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {tgLoading ? "..." : "🔍 TG проверить"}
          </button>
          <button
            onClick={() => runTgNotifier(false)}
            disabled={tgLoading}
            className="text-xs text-blue-400 hover:text-black hover:bg-blue-400 transition-colors border border-blue-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {tgLoading ? "..." : "📬 TG отправить"}
          </button>
          <button
            onClick={runWebhookTest}
            disabled={webhookTesting}
            className="text-xs text-green-400 hover:text-black hover:bg-green-400 transition-colors border border-green-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {webhookTesting ? "⏳ Проверка..." : "🧪 Тест вебхука"}
          </button>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-6 space-y-6">

        {syncResult && (
          <div className="rounded-xl px-5 py-3 text-sm border bg-primary/10 border-primary/30 text-primary">
            ✅ {syncResult.message || JSON.stringify(syncResult)}
          </div>
        )}

        {error && (
          <div className="rounded-xl px-5 py-3 text-sm border bg-red-500/10 border-red-500/30 text-red-400">
            ❌ {error}
          </div>
        )}

        {webhookResult && (
          <div className={`rounded-xl px-5 py-4 text-sm border ${webhookResult.ok ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"}`}>
            <div className={`font-bold mb-3 ${webhookResult.ok ? "text-green-400" : "text-red-400"}`}>
              {webhookResult.summary}
            </div>
            {webhookResult.results && (
              <div className="space-y-1.5">
                {Object.entries(webhookResult.results).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-3 text-xs">
                    <span className={val.ok ? "text-green-400" : "text-red-400"}>{val.ok ? "✅" : "❌"}</span>
                    <span className="text-white/40 uppercase tracking-wider w-36">{key.replace(/_/g, " ")}</span>
                    <span className="text-white/60">{val.event_name || val.note || val.error || (val.message_id ? `msg #${val.message_id}` : "") || (val.cached_orders_exist ? "есть заказы в БД" : "БД пуста")}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tgResult && (
          <div className={`rounded-xl px-5 py-3 text-sm border ${tgResult.error ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-blue-500/10 border-blue-500/30 text-blue-300"}`}>
            {tgResult.error ? `❌ ${tgResult.error}` : `📬 ${tgResult.message}`}
          </div>
        )}

        {/* Вебхук Nethouse */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-3">🔗 Вебхук Nethouse</h3>
          <p className="text-xs text-white/40 mb-3">
            Скопируй URL ниже и вставь в{" "}
            <a
              href="https://events.nethouse.ru/edit/135311/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:opacity-70"
            >
              настройки события
            </a>
            {" "}→ вкладка <b className="text-white/60">«Приложения»</b> → раздел <b className="text-white/60">«Передача данных»</b>
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            <code className="bg-black border border-white/10 rounded px-3 py-2 text-xs text-primary font-mono break-all flex-1">
              https://api.base44.com/api/apps/69f8e73a2f1a54fb3f38d2aa/functions/nethouseWebhook?secret=<span className="text-white/40">[NETHOUSE_WEBHOOK_SECRET]</span>
            </code>
            <button
              onClick={() => {
                navigator.clipboard.writeText("https://api.base44.com/api/apps/69f8e73a2f1a54fb3f38d2aa/functions/nethouseWebhook?secret=");
                alert("Скопировано! Допиши значение секрета в конце.");
              }}
              className="text-xs border border-white/10 hover:border-primary/40 text-white/40 hover:text-primary px-3 py-2 rounded transition-colors whitespace-nowrap"
            >
              📋 Копировать
            </button>
          </div>
          <p className="text-xs text-white/25 mt-2">
            Значение секрета — это переменная <code className="text-white/40">NETHOUSE_WEBHOOK_SECRET</code> из настроек приложения.
          </p>
        </div>

        {/* Настройки цены Standart */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">⚙️ Управление ценой Standart</h3>
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1">Продано билетов</label>
              <input
                type="number"
                value={manualSoldCount}
                onChange={(e) => setManualSoldCount(Math.max(0, parseInt(e.target.value) || 0))}
                className="bg-black/50 border border-white/10 rounded px-3 py-2 text-white text-sm w-28"
              />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1">Текущая цена</label>
              <input
                type="number"
                value={manualCurrentPrice}
                onChange={(e) => setManualCurrentPrice(Math.max(0, parseInt(e.target.value) || 0))}
                className="bg-black/50 border border-white/10 rounded px-3 py-2 text-white text-sm w-32"
              />
            </div>
            <div className="bg-primary/10 border border-primary/30 rounded px-3 py-2">
              <div className="text-xs text-white/40 uppercase tracking-wider">Следующая цена</div>
              <div className="text-lg font-bold text-primary">{fmtRub(manualCurrentPrice + 100)}</div>
            </div>
            <div className="text-xs text-white/40">
              До повышения: <span className="text-primary font-bold">{Math.max(0, 5 - (manualSoldCount % 5))}</span> шт.
            </div>
            <button
              onClick={savePriceSettings}
              disabled={savingPrice}
              className="bg-primary text-black font-bold text-xs px-4 py-2 rounded-full hover:bg-yellow-300 transition-colors disabled:opacity-40"
            >
              {savingPrice ? "..." : "💾 Сохранить"}
            </button>
            {priceMsg && <span className="text-xs text-white/60">{priceMsg}</span>}
          </div>
        </div>

        {/* Пустое состояние */}
        {!data && !loading && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="text-6xl mb-6">📊</div>
            <h2 className="font-display text-2xl font-black uppercase mb-3">Данных нет</h2>
            <p className="text-white/40 text-sm mb-8 max-w-sm">
              Нажмите «Выгрузить из Nethouse», чтобы загрузить актуальные данные о продажах
            </p>
            <button
              onClick={syncFromNethouse}
              disabled={syncing}
              className="text-sm font-bold text-black bg-primary hover:bg-yellow-300 transition-colors px-6 py-3 rounded-full disabled:opacity-40"
            >
              {syncing ? "Синхронизация..." : "⬇️ Выгрузить из Nethouse"}
            </button>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {data && !loading && (
          <div className="space-y-10">
            <div>
              <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Общая касса</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="Выручка" value={fmtRub(summary.totalRevenue)} highlight />
                <StatCard label="Оплаченных заказов" value={fmt(summary.totalOrders)} />
                <StatCard label="Билетов продано" value={fmt(summary.totalTickets)} />
                <StatCard label="Средний чек" value={fmtRub(summary.totalOrders > 0 ? summary.totalRevenue / summary.totalOrders : 0)} />
              </div>
            </div>

            <div>
              <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Разбивка</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="Платных билетов" value={fmt(mainPaid.reduce((s,t)=>s+t.count,0))} />
                <StatCard label="Бесплатных" value={fmt(mainFree.reduce((s,t)=>s+t.count,0))} />
                <StatCard label="Опций продано" value={fmt(totalOptionsCount)} />
                <StatCard label="Выручка с опций" value={fmtRub(options.reduce((s,t)=>s+t.revenue,0))} />
              </div>
            </div>

            <div>
              <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Основные билеты — платные</h2>
              <TicketTable tickets={mainPaid} totalRevenue={summary.totalRevenue} />
            </div>

            {mainFree.length > 0 && (
              <div>
                <h2 className="text-xs tracking-[.18em] uppercase text-white/40 font-semibold mb-5">Основные билеты — бесплатные</h2>
                <TicketTable tickets={mainFree} totalRevenue={summary.totalRevenue} />
              </div>
            )}

            <div>
              <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Опции и дополнения</h2>
              <TicketTable tickets={options} totalRevenue={summary.totalRevenue} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, highlight }) {
  return (
    <div className={`rounded-2xl p-5 border ${highlight ? "bg-primary/10 border-primary/30" : "bg-[#0a0a0a] border-white/10"}`}>
      <div className="text-xs text-white/40 uppercase tracking-wider mb-2">{label}</div>
      <div className={`font-display text-2xl md:text-3xl font-black ${highlight ? "text-primary" : "text-white"}`}>{value}</div>
    </div>
  );
}

function TicketTable({ tickets, totalRevenue }) {
  if (!tickets.length) return <p className="text-white/30 text-sm">Нет данных</p>;
  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 text-white/35 text-xs uppercase tracking-wider">
            <th className="text-left px-5 py-3">Тип</th>
            <th className="text-right px-5 py-3">Цена</th>
            <th className="text-right px-5 py-3">Кол-во</th>
            <th className="text-right px-5 py-3">Выручка</th>
            <th className="text-right px-5 py-3">Доля</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t, i) => {
            const share = totalRevenue > 0 ? (t.revenue / totalRevenue * 100).toFixed(1) : "0.0";
            return (
              <tr key={t.ticket_id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                <td className="px-5 py-3 font-medium text-white/80">{t.name}</td>
                <td className="px-5 py-3 text-right text-white/50">
                  {t.price === 0 ? <span className="text-white/25 text-xs italic">—</span> : fmtRub(t.price)}
                </td>
                <td className="px-5 py-3 text-right font-bold text-white">{fmt(t.count)}</td>
                <td className="px-5 py-3 text-right font-bold text-primary">
                  {t.revenue === 0 ? <span className="text-white/20">—</span> : fmtRub(t.revenue)}
                </td>
                <td className="px-5 py-3 text-right text-white/40 text-xs">
                  {t.revenue === 0 ? "—" : `${share}%`}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t border-white/20">
            <td className="px-5 py-3 text-xs uppercase tracking-wider text-white/40">Итого</td>
            <td />
            <td className="px-5 py-3 text-right font-bold text-white">{fmt(tickets.reduce((s, t) => s + t.count, 0))}</td>
            <td className="px-5 py-3 text-right font-bold text-primary">{fmtRub(tickets.reduce((s, t) => s + t.revenue, 0))}</td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}