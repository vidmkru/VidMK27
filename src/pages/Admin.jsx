import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";

const EVENT_ID = 135311;

// Основные типы билетов (по названиям из Nethouse)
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
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    base44.auth.me().then((user) => {
      if (!user || user.role !== "admin") {
        navigate("/");
        return;
      }
      loadStats();
    }).catch(() => navigate("/"));
  }, []);

  const [priceUpdateResult, setPriceUpdateResult] = useState(null);
  const [priceUpdating, setPriceUpdating] = useState(false);
  const [tgResult, setTgResult] = useState(null);
  const [tgLoading, setTgLoading] = useState(false);
  const [syncResult, setSyncResult] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [showWebhookInfo, setShowWebhookInfo] = useState(false);
  const [manualSoldCount, setManualSoldCount] = useState(0);
  const [manualCurrentPrice, setManualCurrentPrice] = useState(8900);
  const [savingPrice, setSavingPrice] = useState(false);

  const loadStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await base44.functions.invoke("nethouseStats", { action: "stats", event_id: EVENT_ID });
      setData(res.data);
      
      // Load saved price settings
      try {
        const priceRes = await base44.functions.invoke("standartPriceSave", { action: "load" });
        if (priceRes.data?.record) {
          setManualSoldCount(priceRes.data.record.sold_count || 0);
          setManualCurrentPrice(priceRes.data.record.current_price || 8900);
        }
      } catch (e) {
        // Ignore if not found
      }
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
      setPriceUpdateResult({ status: 'saved', message: '✅ Настройки сохранены' });
      setTimeout(() => setPriceUpdateResult(null), 3000);
    } catch (e) {
      setPriceUpdateResult({ error: e.message });
    }
    setSavingPrice(false);
  };

  const runPriceUpdate = async (dryRun = false) => {
    setPriceUpdating(true);
    setPriceUpdateResult(null);
    try {
      const res = await base44.functions.invoke("nethouseUpdatePrice", { dry_run: dryRun });
      setPriceUpdateResult(res.data);
    } catch (e) {
      setPriceUpdateResult({ error: e.message });
    }
    setPriceUpdating(false);
  };

  const runFullSync = async (dryRun = false) => {
    setSyncing(true);
    setSyncResult(null);
    try {
      const res = await base44.functions.invoke("nethouseFullSync", { dry_run: dryRun });
      setSyncResult(res.data);
    } catch (e) {
      setSyncResult({ error: e.message });
    }
    setSyncing(false);
    if (!dryRun) loadStats();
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

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-white/40 text-sm">Загружаем данные Nethouse...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center flex-col gap-4">
        <p className="text-red-400">{error}</p>
        <button onClick={loadStats} className="text-sm text-primary border border-primary/40 px-4 py-2 rounded-full hover:bg-primary/10 transition-colors">
          Повторить
        </button>
      </div>
    );
  }

  const { summary, byTicketType } = data;

  const mainTickets = byTicketType.filter(t => MAIN_TICKET_NAMES.includes(t.name));
  const options = byTicketType.filter(t => !MAIN_TICKET_NAMES.includes(t.name));

  const totalPaidCount = mainTickets.reduce((s, t) => s + t.count, 0);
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
        <div className="flex items-center gap-2">
          <button
            onClick={() => runPriceUpdate(true)}
            disabled={priceUpdating}
            className="text-xs text-white/40 hover:text-primary transition-colors border border-white/10 hover:border-primary/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {priceUpdating ? "..." : "⚡ Проверить цену Standart"}
          </button>
          <button
            onClick={() => runPriceUpdate(false)}
            disabled={priceUpdating}
            className="text-xs text-primary hover:text-black hover:bg-primary transition-colors border border-primary/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {priceUpdating ? "..." : "↑ Обновить цену в Nethouse"}
          </button>
          <button
            onClick={() => runFullSync(true)}
            disabled={syncing}
            className="text-xs text-white/40 hover:text-green-400 transition-colors border border-white/10 hover:border-green-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {syncing ? "..." : "🔍 Проверить синхр."}
          </button>
          <button
            onClick={() => runFullSync(false)}
            disabled={syncing}
            className="text-xs text-green-400 hover:text-black hover:bg-green-400 transition-colors border border-green-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {syncing ? "..." : "🔄 Полная синхронизация"}
          </button>
          <button
            onClick={() => setShowWebhookInfo(!showWebhookInfo)}
            className="text-xs text-white/40 hover:text-white transition-colors border border-white/10 hover:border-white/30 px-3 py-1.5 rounded-full"
          >
            🔗 Webhook URL
          </button>
          <button
            onClick={() => runTgNotifier(true)}
            disabled={tgLoading}
            className="text-xs text-white/40 hover:text-blue-400 transition-colors border border-white/10 hover:border-blue-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {tgLoading ? "..." : "🔍 Проверить TG"}
          </button>
          <button
            onClick={() => runTgNotifier(false)}
            disabled={tgLoading}
            className="text-xs text-blue-400 hover:text-black hover:bg-blue-400 transition-colors border border-blue-400/40 px-3 py-1.5 rounded-full disabled:opacity-40"
          >
            {tgLoading ? "..." : "📬 Отправить TG"}
          </button>
          <button
            onClick={loadStats}
            className="text-xs text-white/40 hover:text-primary transition-colors border border-white/10 hover:border-primary/40 px-3 py-1.5 rounded-full"
          >
            ↻ Обновить
          </button>
        </div>
      </div>

      {priceUpdateResult && (
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 pt-4">
          <div className={`rounded-xl px-5 py-3 text-sm border ${priceUpdateResult.error ? "bg-red-500/10 border-red-500/30 text-red-400" : priceUpdateResult.status === "updated" ? "bg-primary/10 border-primary/30 text-primary" : "bg-white/5 border-white/10 text-white/60"}`}>
            {priceUpdateResult.error
              ? `❌ ${priceUpdateResult.error}`
              : priceUpdateResult.status === "no_change"
              ? `✅ ${priceUpdateResult.message} (продано: ${priceUpdateResult.sold} шт.)`
              : priceUpdateResult.status === "dry_run"
              ? `🔍 ${priceUpdateResult.message} (продано: ${priceUpdateResult.sold} шт.)`
              : priceUpdateResult.status === "updated"
              ? `🚀 ${priceUpdateResult.message} (продано: ${priceUpdateResult.sold} шт.)`
              : JSON.stringify(priceUpdateResult)
            }
          </div>
        </div>
      )}

      {syncResult && (
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 pt-4">
          <div className={`rounded-xl px-5 py-3 text-sm border ${syncResult.error ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-green-500/10 border-green-500/30 text-green-400"}`}>
            {syncResult.error
              ? `❌ ${syncResult.error}`
              : `${syncResult.status === 'dry_run' ? '🔍 Проверка' : '✅ Синхронизация завершена'}: найдено ${syncResult.new_orders_found} новых заказов, сохранено ${syncResult.created_in_db ?? '—'}, уведомлений отправлено ${syncResult.telegram_sent ?? '—'}. Standart продано: ${syncResult.standart_sold} шт., верная цена: ${fmtRub(syncResult.standart_correct_price)}`
            }
          </div>
        </div>
      )}

      {showWebhookInfo && (
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 pt-4">
          <div className="rounded-xl px-5 py-4 text-sm border bg-white/5 border-white/15">
            <div className="font-bold text-white mb-2">🔗 Настройка Webhook в Nethouse</div>
            <p className="text-white/50 text-xs mb-3">Добавьте этот URL в Nethouse → Мероприятие → Приложения → Webhook, чтобы получать мгновенные уведомления о новых оплатах:</p>
            <div className="bg-black/50 rounded-lg px-4 py-2.5 font-mono text-xs text-primary break-all select-all">
              {`https://api.base44.com/api/apps/${window.location.hostname.split('.')[0]}/functions/nethouseWebhook?secret=`}
              <span className="text-white/50">[NETHOUSE_WEBHOOK_SECRET]</span>
            </div>
            <p className="text-white/35 text-xs mt-2">Замените <span className="text-primary">[NETHOUSE_WEBHOOK_SECRET]</span> на значение секрета, который вы установили.</p>
            <p className="text-white/35 text-xs mt-1">⚡ Первый раз — сделайте «Полную синхронизацию» чтобы загрузить все существующие заказы.</p>
          </div>
        </div>
      )}

      {/* Ручное управление ценой Standart */}
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 pt-6">
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">⚙️ Ручное управление ценой Standart</h3>
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1">Куплено билетов в 5-ке</label>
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
          </div>
        </div>
      </div>
      {tgResult && (
        <div className="mx-auto max-w-[1200px] px-5 md:px-10 pt-3">
          <div className={`rounded-xl px-5 py-3 text-sm border ${tgResult.error ? "bg-red-500/10 border-red-500/30 text-red-400" : tgResult.count > 0 ? "bg-blue-500/10 border-blue-500/30 text-blue-300" : "bg-white/5 border-white/10 text-white/60"}`}>
            {tgResult.error
              ? `❌ Telegram: ${tgResult.error}`
              : `📬 ${tgResult.message}`
            }
            {tgResult.orders?.length > 0 && (
              <ul className="mt-2 space-y-0.5 text-xs opacity-70">
                {tgResult.orders.map((o, i) => (
                  <li key={i}>#{o.order_id} — {o.buyer} · {o.tickets} · {o.price} ₽</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-10 space-y-12">

        {/* ОБЩАЯ КАССА */}
        <div>
          <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Общая касса (только оплаченные)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Выручка" value={fmtRub(summary.totalRevenue)} highlight />
            <StatCard label="Оплаченных заказов" value={fmt(summary.totalOrders)} />
            <StatCard label="Билетов продано" value={fmt(summary.totalTickets)} />
            <StatCard label="Средний чек" value={fmtRub(summary.totalOrders > 0 ? summary.totalRevenue / summary.totalOrders : 0)} />
          </div>
        </div>

        {/* ОСНОВНЫЕ / ОПЦИИ */}
        <div>
          <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Разбивка по категориям</h2>
          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Основных билетов" value={fmt(totalPaidCount)} sub={`${mainTickets.length} типов`} />
            <StatCard label="Опций продано" value={fmt(totalOptionsCount)} sub={`${options.length} типов`} />
          </div>
        </div>

        {/* ОСНОВНЫЕ БИЛЕТЫ */}
        <div>
          <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Основные билеты</h2>
          <TicketTable tickets={mainTickets} totalRevenue={summary.totalRevenue} />
        </div>

        {/* ОПЦИИ */}
        <div>
          <h2 className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">Опции и дополнения</h2>
          <TicketTable tickets={options} totalRevenue={summary.totalRevenue} />
        </div>

      </div>
    </div>
  );
}

function StatCard({ label, value, sub, highlight }) {
  return (
    <div className={`rounded-2xl p-5 border ${highlight ? "bg-primary/10 border-primary/30" : "bg-[#0a0a0a] border-white/10"}`}>
      <div className="text-xs text-white/40 uppercase tracking-wider mb-2">{label}</div>
      <div className={`font-display text-2xl md:text-3xl font-black ${highlight ? "text-primary" : "text-white"}`}>{value}</div>
      {sub && <div className="text-xs text-white/30 mt-1">{sub}</div>}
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