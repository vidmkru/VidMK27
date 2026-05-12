import React, { useRef } from "react";
import { ArrowUpRight, ChevronRight, ChevronLeft } from "lucide-react";

const PROJECTS = [
  {
    name: "Клуб продакшенов HoV",
    desc: "Закрытый клуб для продакшн-компаний — ежемесячные встречи, база подрядчиков, нетворкинг и внутренние ресурсы индустрии.",
    url: "https://hov.pro",
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/70c248f56_-7.png",
  },
  {
    name: "SKILLOUT хакатон",
    desc: "Турнир генеративного контента от создателей VidMK. AI, видео, креатив — соревнования для профессионалов.",
    url: "https://skillout.pro",
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/4219a7b92_3.png",
  },
  {
    name: "НРАВКИ",
    desc: "Честная премия медиа, созданная для признания лучшего контента и творческих достижений в индустрии.",
    url: null,
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f34c1ede5_-4.png",
  },
  {
    name: "Хаб AI креаторов",
    desc: "Профессиональная сеть AI-креаторов — рейтинги, проекты, сообщество и возможности для роста.",
    url: "https://hub.skillout.pro",
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/83abedd6a_2.png",
  },
  {
    name: "Вечеринки RESET",
    desc: "Серия неформальных индустриальных вечеринок для тех, кто делает кино, видео и контент.",
    url: "https://vidmk.ru/reset",
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/63cb417ac_-8.png",
  },
  {
    name: "Образовательная платформа",
    desc: "Архив записей всех лекций VidMK — смотри в любое время. Доступ по билету или подписке.",
    url: "https://platform.vidmk.ru",
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/0a35b60fe_-12.png",
  },
];

export default function EcosystemSection() {
  const scrollRef = useRef(null);

  const scrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 280, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -280, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-black relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="relative max-w-[1280px] mx-auto">
        <div className="px-5 md:px-10 mb-8">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Экосистема
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
            VidMK — это <span className="text-primary">экосистема.</span>
          </h2>
          {/* Description + arrows side by side */}
          <div className="flex items-end justify-between gap-6">
            <p className="text-base text-white/50 max-w-[640px] leading-relaxed">
              VidMK26 — флагманский проект экосистемы. Вокруг него выстроена целая инфраструктура для роста в AI-, кино- и видеоиндустрии.
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={scrollPrev}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Назад"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollNext}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Вперёд"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable cards — peek effect via padding-right */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth px-5 md:px-10 pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {PROJECTS.map((p) => (
            <div
              key={p.name}
              className="group bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-primary/40 transition-colors flex-shrink-0 w-[72vw] sm:w-[46vw] md:w-[360px]"
            >
              {/* Logo area — full width/height of image */}
              <div className="flex items-center justify-center bg-[#050505] overflow-hidden flex-shrink-0">
                <img
                  src={p.logo}
                  alt={p.name}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3 p-5 flex-1">
                <div className="font-display text-base font-bold uppercase tracking-tight group-hover:text-primary transition-colors leading-tight">
                  {p.name}
                </div>
                <p className="text-sm text-white/45 leading-relaxed flex-1">{p.desc}</p>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-white transition-colors mt-1"
                  >
                    Перейти <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
          {/* Extra right padding so last card doesn't flush the edge */}
          <div className="flex-shrink-0 w-4 md:w-6" />
        </div>
      </div>
    </section>
  );
}