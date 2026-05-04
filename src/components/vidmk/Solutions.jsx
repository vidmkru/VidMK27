import React from "react";

const CARDS = [
  { size: "big", kicker: "Нетворкинг", h: "Организованный · нетворкинг", p: "Зона нетворкинга, где каждые полчаса проходят сессии встреч. Бренды встречаются с подрядчиками по расписанию.", items: ["Слоты по 15 минут — без бриф-сессий", "Предварительный матчинг по нише и бюджету", "Приватные переговорные с NDA"] },
  { size: "med", kicker: "Лекции", h: "Практика от практиков", p: "Кейсы брендов, агентств и продакшенов. Разбор успешных проектов и цифры.", items: ["Кейсы брендов и агентств", "Разбор каналов топ-блогеров", "AI в продакшене: процессы и workflow", "Управление бюджетом и командой"] },
  { size: "sm", kicker: "Технологии", h: "AI Production", p: "Лучшие продакшн-студии раскроют внутрянку: как устроено производство рекламы с AI." },
  { size: "sm", kicker: "Экспертиза", h: "Разбор вашего видео", p: "Принесите свои видео — топ-специалисты разберут каждый кадр." },
  { size: "sm", kicker: "Операционал", h: "Управление контентом", p: "Всё про организацию контент-производства внутри бренда." },
];

const sizeClasses = { big: "col-span-12 lg:col-span-7", med: "col-span-12 lg:col-span-5", sm: "col-span-12 md:col-span-6 lg:col-span-4" };

export default function Solutions() {
  return (
    <section id="solutions" className="py-20 md:py-28 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-[30%] -right-[20%] w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,204,36,0.08),transparent_60%)] blur-[60px] pointer-events-none" />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />04 / Что вы получите
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Два дня, которые <span className="text-primary">закроют</span> год работы отдела маркетинга.
          </h2>
          <p className="text-lg text-white/55 leading-relaxed max-w-[720px]">Форум спроектирован как B2B-платформа: инструменты, контакты и решения, которые можно унести и применить в понедельник.</p>
        </div>
        <div className="grid grid-cols-12 gap-5 mt-16">
          {CARDS.map((c, i) => (
            <div key={i} className={`${sizeClasses[c.size]} bg-[#0a0a0a] border border-white/10 rounded-3xl p-9 flex flex-col gap-5 hover:border-primary transition-colors`}>
              <span className="text-[11px] tracking-[.15em] uppercase text-primary font-semibold">{c.kicker}</span>
              <h3 className="font-display text-2xl uppercase font-bold tracking-tight leading-tight">{c.h}</h3>
              <p className="text-[15px] text-white/55 leading-relaxed">{c.p}</p>
              {c.items && (
                <ul className="flex flex-col gap-2.5">
                  {c.items.map((item, j) => (
                    <li key={j} className="text-sm text-white/55 pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-primary before:font-bold">{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}