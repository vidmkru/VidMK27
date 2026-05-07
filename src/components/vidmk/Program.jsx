import React from "react";

const TRACKS = [
  { count: "14", ico: "BC", h: "Зал для брендов", p: "Продакшн-студии и агентства разбирают успешные кейсы." },
  { count: "11", ico: "AI", h: "AI Production", p: "AI-пайплайны продакшена: от сценария до монтажа." },
  { count: "9", ico: "P", h: "In-house продакшн", p: "Как построить системное производство видео внутри бренда." },
  { count: "8", ico: "S", h: "Зал управления", p: "Закрытые круглые столы CMO: стратегия видео на 2026." },
];

export default function Program() {
  return (
    <section id="program" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />07 / Программа для брендов
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Четыре <span className="text-primary">трека</span>,<br /> спроектированных под заказчика видео.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-12">
          {TRACKS.map((t) => (
            <div key={t.ico} className="bg-[#0a0a0a] border border-white/10 rounded-[18px] p-7 min-h-[220px] flex flex-col gap-3 hover:bg-[#141414] hover:border-primary transition-all relative overflow-hidden">
              <span className="absolute top-5 right-5 font-display text-lg text-primary font-black">{t.count}</span>
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary flex items-center justify-center text-primary font-display text-sm font-black">
                {t.ico}
              </div>
              <h4 className="font-display text-[15px] uppercase font-bold leading-tight tracking-tight">{t.h}</h4>
              <p className="text-[13px] text-white/55 leading-relaxed">{t.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}