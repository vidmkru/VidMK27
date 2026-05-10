import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const HALLS = [
  {
    num: "1",
    name: "Open Talks",
    desc: "Главная сцена форума. Ключевые доклады, тренды индустрии, громкие имена.",
    color: "border-white/20",
    tag: null,
    big: true,
  },
  {
    num: "2",
    name: "AI & Реклама",
    desc: "Нейросети в производстве, AI-инструменты для видеомейкеров, автоматизация.",
    color: "border-white/20",
    tag: null,
  },
  {
    num: "3",
    name: "Постпродакшн",
    desc: "Монтаж, цветокоррекция, VFX, звук. Разборы с профессионалами.",
    color: "border-white/20",
    tag: null,
  },
  {
    num: "4",
    name: "Кино & Сериалы",
    desc: "Полный метр, короткий метр, сериалы — производство, дистрибуция, финансирование.",
    color: "border-white/20",
    tag: null,
  },
  {
    num: "5",
    name: "Блогеры & Бренды",
    desc: "Монетизация, коллаборации, продажи через видео, работа с брендами.",
    color: "border-white/20",
    tag: null,
  },
  {
    num: "6",
    name: "Зал инвестиций",
    desc: "Питчинг проектов инвесторам и платформам в прямом эфире. Реальные деньги, реальные сделки.",
    color: "border-[#7c3aed]/60",
    tag: "PRO/VIP",
    highlight: true,
    links: [
      { label: "Инвест-зал →", href: "https://vidmk.ru/investzal" },
      { label: "Питчинг →", href: "https://vidmk.ru/pitching" },
    ],
  },
  {
    num: "7",
    name: "Зал менторов",
    desc: "Личные консультации от топ-спикеров. 30 минут, один-на-один, по записи.",
    color: "border-primary/40",
    tag: "PRO/VIP",
  },
  {
    num: "8",
    name: "B2B Match Zone",
    desc: "15-минутные слоты с предварительным матчингом: бренд × автор × студия.",
    color: "border-white/20",
    tag: null,
  },
];

function HallCard({ hall, className = "" }) {
  return (
    <div
      className={`rounded-2xl border-2 p-6 flex flex-col gap-3 ${
        hall.highlight ? "bg-[#1a0a2e]" : "bg-[#0a0a0a]"
      } ${hall.color} transition-colors hover:border-primary/50 ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="font-display text-4xl font-black text-white/10 leading-none">{hall.num}</div>
        {hall.tag && (
          <span className={`text-[10px] tracking-[.12em] uppercase font-bold px-2.5 py-1 rounded-full ${
            hall.highlight ? "bg-[#7c3aed] text-white" : "border border-primary/40 text-primary"
          }`}>
            {hall.tag}
          </span>
        )}
      </div>
      <div className="font-display text-base font-bold uppercase tracking-tight text-white">{hall.name}</div>
      <p className="text-xs text-white/45 leading-relaxed flex-1">{hall.desc}</p>
      {hall.links && (
        <div className="flex flex-wrap gap-2 mt-1">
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

        {/* Line 1: Hall 1 big (50%) + Hall 2 + Hall 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4">
          {HALLS.slice(0, 3).map((hall) => (
            <HallCard key={hall.num} hall={hall} className={hall.big ? "sm:col-span-2" : "sm:col-span-1"} />
          ))}
        </div>

        {/* Line 2: Hall 4 + Hall 5 + Hall 6 + Hall 7 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {HALLS.slice(3, 7).map((hall) => (
            <HallCard key={hall.num} hall={hall} />
          ))}
        </div>

        {/* Line 3: Hall 8 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <HallCard hall={HALLS[7]} className="sm:col-span-2" />
        </div>

        {/* Exhibition banner */}
        <div className="rounded-2xl bg-primary p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1">
            <div className="text-[10px] tracking-[.15em] uppercase font-bold text-black/50 mb-1">Выставка</div>
            <div className="font-display text-xl font-black uppercase tracking-tight text-black mb-2">
              Tech Expo & Индустриальные партнёры
            </div>
            <p className="text-xs text-black/60 leading-relaxed">
              Камеры, свет, AI-инструменты, оборудование. Протестируйте и пообщайтесь с инженерами.
            </p>
          </div>
          {partners.length > 0 && (
            <div className="flex flex-wrap gap-4 items-center justify-center">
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
            className="shrink-0 bg-black text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-[#1a1a1a] transition-colors whitespace-nowrap"
          >
            Условия интеграции
          </a>
        </div>
      </div>
    </section>
  );
}