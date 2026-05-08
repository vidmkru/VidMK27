import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";

export default function Tickets() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [deadline, setDeadline] = useState("2026-05-15T23:59:59");
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    base44.auth.me().then(user => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
    
    const stored = localStorage.getItem("vidmk_price_deadline");
    if (stored) setDeadline(stored);
  }, []);

  const handleSaveDeadline = () => {
    localStorage.setItem("vidmk_price_deadline", deadline);
    window.location.reload();
  };
  return (
    <section id="price" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px] flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />11 / Билеты
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
              Выберите <span className="text-primary">свой формат</span> участия.
            </h2>
            <div className="inline-block bg-primary/10 border border-dashed border-primary rounded-[10px] px-3.5 py-2.5 text-xs text-primary font-semibold tracking-wider mt-2">
              ⚡ Текущие цены действуют до 15 мая 2026.
            </div>
          </div>
          {isAdmin && (
            <div className="bg-primary/10 border border-primary/30 rounded-xl p-4 text-sm">
              <button onClick={() => setShowAdmin(!showAdmin)} className="font-bold text-primary hover:text-white transition-colors">
                ⚙️ Админка билетов
              </button>
              {showAdmin && (
                <div className="mt-3 flex flex-col gap-3">
                  <div>
                    <label className="text-xs text-white/55 block mb-1">Дедлайн подорожания:</label>
                    <input
                      type="datetime-local"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="bg-black/50 border border-primary/30 rounded px-2 py-1 text-xs text-white w-full"
                    />
                  </div>
                  <button
                    onClick={handleSaveDeadline}
                    className="bg-primary text-black font-bold text-xs px-3 py-1 rounded hover:bg-white transition-colors"
                  >
                    Сохранить
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-14 max-w-[560px] lg:max-w-none mx-auto">
          {/* STANDART */}
          <div className="rounded-3xl p-9 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/20 hover:-translate-y-1 transition-all">
            <div className="font-display text-4xl font-black uppercase tracking-tight">Standart</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Офлайн-участие 2 дня","Онлайн-трансляция","Записи VidMK26, 1 месяц доступа","Презентации спикеров","Нетворкинг-чат форума"].map(f => (
                <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
              ))}
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-display text-[28px] md:text-[34px] font-black tracking-tight whitespace-nowrap leading-none">8 900 ₽</span>
                <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">9 900 ₽</span>
              </div>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 15 мая 2026</p>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/135311" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-primary text-black font-bold text-[15px] py-[18px] rounded-full tracking-wider uppercase hover:bg-white transition-colors mt-auto">Купить билет</a>
          </div>

          {/* PRO */}
          <div className="rounded-3xl p-9 flex flex-col gap-4 bg-primary text-black hover:-translate-y-1 transition-all">
            <div className="font-display text-4xl font-black uppercase tracking-tight">PRO</div>
            <ul className="flex flex-col gap-2 text-[13px] text-black">
              {["Офлайн-участие 2 дня","Записи VidMK26 и VidMK25, 3 месяца доступа","Приоритетный доступ в зал инвестиций","Зал менторов с консультациями от спикеров","Ротация вашей визитки на экранах","1 тестовая встреча в Клубе продакшнов","Preparty"].map(f => (
                <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:font-bold">{f}</li>
              ))}
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-display text-[28px] md:text-[34px] font-black tracking-tight whitespace-nowrap leading-none">16 900 ₽</span>
                <span className="text-sm font-bold opacity-40 line-through whitespace-nowrap">18 900 ₽</span>
              </div>
              <p className="text-[11px] opacity-50 uppercase tracking-wider mt-1">до 15 мая 2026</p>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/135311" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-black text-primary font-bold text-[15px] py-[18px] rounded-full tracking-wider uppercase hover:bg-[#1a1a1a] transition-colors mt-auto">Купить билет</a>
          </div>

          {/* VIP */}
          <div className="rounded-3xl p-9 flex flex-col gap-4 bg-[#1a0a2e] border-2 border-[#7c3aed] hover:-translate-y-1 transition-all relative">
            <div className="absolute -top-3 right-6 bg-[#7c3aed] text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">VIP</div>
            <div className="font-display text-4xl font-black uppercase tracking-tight text-[#c4b5fd]">VIP</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Приоритетный доступ ко ВСЕМ залам 2 дня","Записи всех лекций, 6 месяцев доступа","Preparty + AfterParty","Доступ в спикерскую","Клуб продакшнов — 3 месяца","Горячие обеды оба дня","Такси бизнес-класса 2 дня","Личный менеджер 24/7"].map(f => (
                <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-[#c4b5fd] before:font-bold">{f}</li>
              ))}
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-display text-[28px] md:text-[34px] font-black tracking-tight text-[#c4b5fd] whitespace-nowrap leading-none">59 900 ₽</span>
                <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">61 900 ₽</span>
              </div>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 15 мая 2026</p>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/135311" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-[#7c3aed] text-white font-bold text-[15px] py-[18px] rounded-full tracking-wider uppercase hover:bg-[#6d28d9] transition-colors mt-auto">Купить билет</a>
          </div>
        </div>
      </div>
    </section>
  );
}