import React, { useState } from "react";
import { TrendingUp, Users, Building2, Brain, Film, Landmark, ChevronDown } from "lucide-react";

const TOPICS = [
  { icon: TrendingUp, title: "Доходность и риски", desc: "Инвестиции в кино и видео в 2026: какие форматы дают максимальный ROI, как изменились модели монетизации" },
  { icon: Film, title: "Портфельный подход", desc: "Как собирать пул проектов разного масштаба, чтобы снизить риски и сохранять доходность в быстро меняющемся рынке" },
  { icon: Building2, title: "Инвестиции в регионах", desc: "Развитие студий и инфраструктуры — почему регионы становятся новой точкой роста креативной экономики" },
  { icon: Users, title: "Как выбрать проект", desc: "Читаем сценарий и оцениваем питчинг — на что смотреть инвестору, если ты не из индустрии" },
  { icon: Brain, title: "AI и инфраструктура", desc: "Как ИИ меняет экономику производства, снижает себестоимость и открывает новые направления для вложений" },
  { icon: Landmark, title: "Государство как инвестор", desc: "Субсидии, гранты, налоговые льготы и механизмы возвратного финансирования в креативных индустриях 2026" },
];

export default function InvestHall() {
  const [open, setOpen] = useState(null);

  return (
    <section id="invest" className="py-20 md:py-28 bg-[#060606] relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: "linear-gradient(rgba(255,200,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,0,0.04) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-end mb-10">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">
              <span className="w-8 h-px bg-primary" />Зал инвестиций
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
              Мост между <span className="text-primary">инвесторами</span> и кино-индустрией.
            </h2>
            <p className="text-base text-white/55 leading-relaxed mt-3 max-w-[600px]">
              Отдельный зал VidMK26, где инвесторы встречаются с продюсерами, обсуждают реальные кейсы и находят проекты для вложений.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-xl px-5 py-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary font-bold text-sm uppercase tracking-widest">29–30 мая · Soluxe Hotel</span>
            </div>
            <a href="https://vidmk.ru/investzal" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-black font-bold text-sm px-6 py-3 rounded-full tracking-wider uppercase hover:bg-white transition-colors">
              Сайт зала →
            </a>
          </div>
        </div>

        {/* Topics accordion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {TOPICS.map((t, i) => (
            <button
              key={i}
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left px-6 py-4 flex items-center gap-4 hover:bg-white/5 transition-colors group bg-[#060606]"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <t.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-display text-sm uppercase font-bold tracking-tight">{t.title}</h4>
                {open === i && (
                  <p className="text-[13px] text-white/50 leading-relaxed mt-1.5">{t.desc}</p>
                )}
              </div>
              <ChevronDown className={`w-4 h-4 text-white/30 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}