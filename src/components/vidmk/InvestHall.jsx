import React from "react";
import { TrendingUp, Users, Building2, Brain, Film, Landmark } from "lucide-react";

const TOPICS = [
  { icon: TrendingUp, title: "Доходность и риски", desc: "Инвестиции в кино и видео в 2026: какие форматы дают максимальный ROI, как изменились модели монетизации" },
  { icon: Film, title: "Портфельный подход", desc: "Как собирать пул проектов разного масштаба, чтобы снизить риски и сохранять доходность в быстро меняющемся рынке" },
  { icon: Building2, title: "Инвестиции в регионах", desc: "Развитие студий и инфраструктуры — почему регионы становятся новой точкой роста креативной экономики" },
  { icon: Users, title: "Как выбрать проект", desc: "Читаем сценарий и оцениваем питчинг — на что смотреть инвестору, если ты не из индустрии" },
  { icon: Brain, title: "AI и инфраструктура", desc: "Как ИИ меняет экономику производства, снижает себестоимость и открывает новые направления для вложений" },
  { icon: Landmark, title: "Государство как инвестор", desc: "Субсидии, гранты, налоговые льготы и механизмы возвратного финансирования в креативных индустриях 2026" },
];

export default function InvestHall() {
  return (
    <section id="invest" className="py-20 md:py-28 bg-[#060606] relative overflow-hidden">
      {/* subtle grid */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: "linear-gradient(rgba(255,200,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,0,0.04) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-14">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Зал инвестиций
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-5">
              Мост между<br /><span className="text-primary">инвесторами</span><br />и кино-индустрией.
            </h2>
            <p className="text-base text-white/55 leading-relaxed max-w-[500px]">
              Отдельный зал VidMK26, где инвесторы встречаются с продюсерами, обсуждают реальные кейсы и находят проекты для вложений. Живые разборы, питчинги и прямые диалоги.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <div className="inline-flex flex-col gap-3 bg-primary/10 border border-primary/30 rounded-2xl px-7 py-6">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary font-bold text-sm uppercase tracking-widest">29–30 мая 2026</span>
              </div>
              <span className="font-display text-lg uppercase font-black tracking-tight">Soluxe Hotel Moscow</span>
              <span className="text-white/55 text-sm">11:00–19:00 · Москва</span>
            </div>
            <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-6 py-3.5 rounded-full tracking-wider uppercase hover:bg-white transition-colors">
              Участвовать в круглом столе →
            </a>
          </div>
        </div>

        {/* Topics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {TOPICS.map((t, i) => (
            <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-primary/40 hover:bg-white/[0.05] transition-all group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <t.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-display text-base uppercase font-bold tracking-tight mb-2">{t.title}</h4>
              <p className="text-[13px] text-white/50 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>

        {/* For whom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              label: "Если вы инвестор",
              items: ["Понять рынок кино изнутри — без витрин и фасадов", "Найти новые направления в креативных индустриях", "Встретиться с кинокомпаниями и продюсерами напрямую", "Усилить портфель проектами с культурной ценностью"],
            },
            {
              label: "Если вы продюсер",
              items: ["Понять, что реально интересно инвесторам", "Получить честную профессиональную обратную связь", "Найти партнёров и улучшить упаковку проекта", "Найти возможности финансирования своих проектов"],
            },
          ].map((col) => (
            <div key={col.label} className="bg-white/[0.03] border border-white/10 rounded-2xl p-7">
              <h4 className="font-display text-sm uppercase font-bold tracking-widest text-primary mb-5">{col.label}</h4>
              <ul className="flex flex-col gap-3">
                {col.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14px] text-white/65 leading-snug">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-8 rounded-2xl bg-primary/[0.06] border border-primary/20 px-7 py-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold uppercase tracking-tight text-base mb-1">Хотите выступить или представить проект?</p>
            <p className="text-sm text-white/55">Напишите Анне Соколовой или позвоните: <span className="text-white font-semibold">+7 (922) 677-78-78</span></p>
          </div>
          <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer"
            className="bg-primary text-black font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors shrink-0">
            Написать в Telegram →
          </a>
        </div>
      </div>
    </section>
  );
}