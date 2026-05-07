import React from "react";

export default function Tickets() {
  return (
    <section id="price" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-14 max-w-[560px] lg:max-w-none mx-auto">
          {/* STANDART */}
          <div className="rounded-3xl p-9 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/20 hover:-translate-y-1 transition-all">
            <div className="font-display text-4xl font-black uppercase tracking-tight">Standart</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Офлайн-участие 2 дня","Онлайн-трансляция","Записи VidMK26, 1 месяц доступа","Презентации спикеров","Нетворкинг-чат форума"].map(f => (
                <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
              ))}
            </ul>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="font-display text-[26px] font-black tracking-tight">8 900 ₽</span>
              <span className="text-[10px] text-white/40 uppercase tracking-wider">Цена с 15 мая:</span>
              <span className="text-sm font-bold text-white/55">9 900 ₽</span>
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
            <div className="flex items-baseline gap-3 mt-1">
              <span className="font-display text-[26px] font-black tracking-tight">16 900 ₽</span>
              <span className="text-[10px] opacity-60 uppercase tracking-wider">Цена с 15 мая:</span>
              <span className="text-sm font-bold opacity-55">18 900 ₽</span>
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
            <div className="flex items-baseline gap-3 mt-1">
              <span className="font-display text-[26px] font-black tracking-tight text-[#c4b5fd]">59 900 ₽</span>
              <span className="text-[10px] text-white/40 uppercase tracking-wider">Цена с 15 мая:</span>
              <span className="text-sm font-bold text-white/55">61 900 ₽</span>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/135311" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-[#7c3aed] text-white font-bold text-[15px] py-[18px] rounded-full tracking-wider uppercase hover:bg-[#6d28d9] transition-colors mt-auto">Купить билет</a>
          </div>
        </div>
      </div>
    </section>
  );
}