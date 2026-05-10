import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const HALLS = [
  {
    num: "1",
    name: "Главный зал OPEN TALKS",
    desc: "Хедлайнеры индустрии. Дискуссии от лидеров на самые наболевшие темы.",
    color: "border-white/20",
    tag: null,
    big: true,
    bg: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/afab8e10d_image.png",
  },
  {
    num: "2",
    name: "Кино и сериалы",
    desc: "Режиссура, продюсирование кино.",
    color: "border-white/20",
    tag: null,
  },
  {
    num: "3",
    name: "Реклама и AI",
    desc: "Инновации в AI и коммерческом видео. Опыт лидеров AI рынка в продюсировании и создании рекламы.",
    color: "border-white/20",
    tag: null,
  },
  {
    num: "4",
    name: "Зал практики",
    desc: "Мастер-классы от операторов и гаферов. Съёмка с роборукой, предметная и фуд-съёмка, съёмка на плёнку, работа с лазерами.",
    color: "border-white/20",
    tag: null,
    bg: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/126340df7_2026-05-10_15-43-45.png",
  },
  {
    num: "5",
    name: "Постпродакшн",
    desc: "МК от киномонтажёров, практика по цвету, звуку, CG, VFX и виртуальному продакшену.",
    color: "border-white/20",
    tag: null,
    bg: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/95ddad19c_2026-05-10_15-43-07.png",
  },
  {
    num: "6",
    name: "Зал для инвесторов / Питчинг",
    desc: null,
    color: "border-[#7c3aed]/60",
    tag: null,
    highlight: true,
    links: [
      { label: "Инвест-зал →", href: "https://vidmk.ru/investzal" },
      { label: "Питчинг →", href: "https://vidmk.ru/pitching" },
    ],
  },
  {
    num: "7",
    name: "Для брендов",
    desc: "Продвижение с помощью видео. Кейсы от продакшнов и крупных компаний.",
    color: "border-white/20",
    tag: null,
    bg: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/804e1ad61_image.png",
  },
  {
    num: "8",
    name: "Управление",
    desc: "Бизнес-процессы в продакшенах и инхаус-отделах компаний. Внедрение AI.",
    color: "border-white/20",
    tag: null,
    bg: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/fc9e36c88_image.png",
  },
];

function HallCard({ hall, className = "" }) {
  return (
    <div
      className={`rounded-2xl border-2 p-6 flex flex-col gap-3 relative overflow-hidden ${
        hall.highlight ? "bg-[#1a0a2e]" : "bg-[#0a0a0a]"
      } ${hall.color} transition-colors hover:border-primary/50 ${className}`}
    >
      {hall.bg && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('${hall.bg}')` }}
        />
      )}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <div className="font-display text-4xl font-black text-primary leading-none">{hall.num}</div>
        {hall.tag && (
          <span className={`text-[10px] tracking-[.12em] uppercase font-bold px-2.5 py-1 rounded-full ${
            hall.highlight ? "bg-[#7c3aed] text-white" : "border border-primary/40 text-primary"
          }`}>
            {hall.tag}
          </span>
        )}
      </div>
      <div className="relative z-10 font-display text-base font-bold uppercase tracking-tight text-white">{hall.name}</div>
      {hall.desc && <p className="relative z-10 text-xs text-white/45 leading-relaxed flex-1">{hall.desc}</p>}
      {hall.links && (
        <div className="relative z-10 flex flex-wrap gap-2 mt-1">
          {hall.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-[#c4b5fd] hover:text-white transition-colors underline underline-offset-2"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HallsSection() {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    base44.entities.ExhibitionPartner.filter({ is_active: true }, "order", 50)
      .then(setPartners)
      .catch(() => {});
  }, []);

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Карта форума
        </span>
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
          8 залов — <span className="text-primary">8 направлений.</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[600px] leading-relaxed">
          Каждый зал — отдельная тема и отдельная аудитория. Выбирайте свой трек.
        </p>

        {/* Line 1: Hall 1 (big) + Hall 2 (smaller) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <HallCard hall={HALLS[0]} className="sm:col-span-2" />
          <HallCard hall={HALLS[1]} className="sm:col-span-1" />
        </div>

        {/* Line 2: Hall 3 + Hall 4 + Hall 5 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {HALLS.slice(2, 5).map((hall) => (
            <HallCard key={hall.num} hall={hall} />
          ))}
        </div>

        {/* Line 3: Hall 6 + Hall 7 + Hall 8 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {HALLS.slice(5, 8).map((hall) => (
            <HallCard key={hall.num} hall={hall} />
          ))}
        </div>

        {/* Exhibition banner */}
        <div className="rounded-2xl bg-primary p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-multiply"
            style={{ backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ff92dfcc1_image.png')" }}
          />
          <div className="flex-1 relative z-10">
            <div className="text-[10px] tracking-[.15em] uppercase font-bold text-black/50 mb-1">Выставка</div>
            <div className="font-display text-xl font-black uppercase tracking-tight text-black mb-2">
              Tech Expo & Индустриальные партнёры
            </div>
            <p className="text-xs text-black/60 leading-relaxed">
              Камеры, свет, AI-инструменты, оборудование. Протестируйте и пообщайтесь с инженерами.
            </p>
          </div>
          {partners.length > 0 && (
            <div className="relative z-10 flex flex-wrap gap-4 items-center justify-center">
              {partners.map((p) =>
                p.logo_url ? (
                  <a key={p.id} href={p.website_url || "#"} target="_blank" rel="noopener noreferrer">
                    <img src={p.logo_url} alt={p.name} className="h-8 object-contain grayscale brightness-0" />
                  </a>
                ) : (
                  <span key={p.id} className="text-black/60 font-bold text-sm">{p.name}</span>
                )
              )}
            </div>
          )}
          <a
            href="https://t.me/VidMK_support"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 shrink-0 bg-black text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-[#1a1a1a] transition-colors whitespace-nowrap"
          >
            Условия интеграции
          </a>
        </div>
      </div>
    </section>
  );
}