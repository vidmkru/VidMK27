import React, { useState } from "react";
import ExpoPartnersGrid from "./ExpoPartnersGrid";
import { X } from "lucide-react";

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
    name: "Питчинг",
    desc: null,
    color: "border-[#7c3aed]/60",
    tag: null,
    highlight: true,
    links: [
      { label: "Питчинг →", href: "https://vidmk.ru/pitching" },
    ],
  },
  {
    num: "7",
    name: "Для брендов",
    desc: "Продвижение с помощью видео. Кейсы от продакшнов и крупных компаний.",
    color: "border-white/20",
    tag: "БЕСПЛАТНО ОНЛАЙН",
    freeOnline: true,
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

function FreeOnlinePopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="relative bg-black border border-primary/30 rounded-3xl w-full max-w-[500px] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="absolute w-64 h-64 rounded-full bg-primary/15 blur-[80px] -bottom-10 right-0 pointer-events-none" />
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10">
          <X className="w-4 h-4 text-white" />
        </button>
        <div className="relative z-10 p-8 md:p-10">
          <div className="inline-block border border-primary/40 text-primary text-[10px] tracking-[.12em] uppercase font-bold px-2.5 py-1 rounded-full mb-4">
            БЕСПЛАТНО ОНЛАЙН
          </div>
          <h2 className="font-display text-[clamp(22px,3vw,32px)] font-black uppercase leading-[1.1] tracking-tight mb-4">
            Зал 7 — <span className="text-primary">Для брендов</span>
          </h2>
          <p className="text-[15px] text-white/75 leading-relaxed mb-4">
            Зал «Для брендов» транслируется онлайн бесплатно. Здесь выступают продакшны и крупные компании с кейсами по продвижению с помощью видео.
          </p>
          <p className="text-[13px] text-white/45 leading-relaxed mb-8">
            Зал интересен как бизнесу, так и специалистам. Трансляция доступна на образовательной платформе VidMK без необходимости покупки билета.
          </p>
          <a
            href="https://platform.vidmk.ru/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-black font-bold text-sm px-8 py-3.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
          >
            Перейти на платформу →
          </a>
        </div>
      </div>
    </div>
  );
}

function HallCard({ hall, className = "" }) {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      {showPopup && <FreeOnlinePopup onClose={() => setShowPopup(false)} />}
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
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] tracking-[.12em] uppercase font-bold px-2.5 py-1 rounded-full ${
                hall.highlight ? "bg-[#7c3aed] text-white" : "border border-primary/40 text-primary"
              }`}>
                {hall.tag}
              </span>
              {hall.freeOnline && (
                <button
                  onClick={() => setShowPopup(true)}
                  className="text-[10px] font-bold text-white/50 hover:text-primary transition-colors underline underline-offset-2 whitespace-nowrap"
                >
                  Подробнее
                </button>
              )}
            </div>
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
    </>
  );
}

export default function HallsSection() {

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Карта форума
        </span>
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
          8 залов — <span className="text-primary">8 направлений.</span>
        </h2>
        <p className="text-base text-white/50 mb-3 max-w-[600px] leading-relaxed">
          Каждый зал — отдельная тема и отдельная аудитория. Выбирайте свой трек. Полное расписание всех лекций, панелей и мастер-классов с точным временем и спикерами доступно по ссылке ниже.
        </p>
        <a
          href="https://rasp.vidmk.ru/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors mb-10"
        >
          Полное расписание →
        </a>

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
          <a
            href="#partner-integration"
            onClick={(e) => { e.preventDefault(); document.getElementById("partner-integration")?.scrollIntoView({ behavior: "smooth" }); }}
            className="shrink-0 bg-black text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-[#1a1a1a] transition-colors whitespace-nowrap"
          >
            Условия интеграции
          </a>
        </div>

        {/* Expo partners grid */}
        <ExpoPartnersGrid />
      </div>
    </section>
  );
}