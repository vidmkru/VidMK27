import React from "react";

const ITEMS = [
  { no: "01", name: "B2B Match Zone", desc: "15-минутные встречи 1-на-1 с блогерами по расписанию" },
  { no: "02", name: "CMO Lounge", desc: "Закрытая зона для маркетинг-директоров крупных брендов" },
  { no: "03", name: "Studio Bar", desc: "Встречи с топ-продакшенами у стойки со списком кейсов" },
  { no: "04", name: "Creator Row", desc: "Стенды 80+ блогеров с живой презентацией аудитории" },
  { no: "05", name: "Investor Hall", desc: "Зал инвестиций и питчингов проектов" },
  { no: "06", name: "After-Party", desc: "Вечерний нетворкинг — где закрывается половина контрактов" },
  { no: "07", name: "Regional Chats", desc: "Тематические чаты городов — контакт остаётся после форума" },
];

export default function Networking() {
  return (
    <section id="networking" className="py-20 md:py-28 bg-black overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />08 / Нетворкинг
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Семь зон, где <span className="text-primary">заключают</span><br />реальные сделки.
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 mt-12">
          <div className="flex flex-col border-t border-white/10">
            {ITEMS.map((item) => (
              <div key={item.no} className="flex items-center gap-6 py-6 border-b border-white/10 hover:pl-3 transition-all group">
                <span className="font-display text-xl text-white/35 w-10 shrink-0">{item.no}</span>
                <span className="font-display text-lg uppercase font-bold tracking-tight flex-1 group-hover:text-primary transition-colors">{item.name}</span>
                <span className="text-[13px] text-white/55 max-w-[240px] text-right leading-snug hidden sm:block">{item.desc}</span>
              </div>
            ))}
          </div>
          <div className="aspect-square rounded-3xl bg-[#141414] border border-white/20 relative overflow-hidden flex items-center justify-center text-white/20 font-mono text-[11px] tracking-[.14em] text-center p-10">
            <div className="absolute z-10 top-5 left-5 bg-primary text-black px-4 py-2.5 rounded-xl font-extrabold text-xs -rotate-[3deg]">24 слота в день</div>
            [ СХЕМА ПЛОЩАДКИ · 7 ЗОН ]
            <div className="absolute z-10 bottom-5 right-5 bg-primary text-black px-4 py-2.5 rounded-xl font-extrabold text-xs rotate-[2deg]">200+ блогеров</div>
          </div>
        </div>
      </div>
    </section>
  );
}