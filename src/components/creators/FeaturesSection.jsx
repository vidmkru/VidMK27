import React, { useState, useEffect } from "react";
import { Mic2, Users, Video, Zap, QrCode, Film, Camera, Star } from "lucide-react";
import { base44 } from "@/api/base44Client";

const FEATURES = [
  {
    tag: "Зал инвестиций",
    title: "Питчинг проектов инвесторам и платформам",
    desc: "Авторы кино, сериалов, YouTube-проектов и AI-стартапов выходят на сцену и презентуют идеи инвесторам, продюсерам и онлайн-кинотеатрам. Реальные деньги, реальные сделки — каждый год несколько проектов получают финансирование прямо в зале.",
    icon: Zap,
  },
  {
    tag: "Менторы",
    title: "Зал менторов: личная консультация",
    desc: "Принесите свой проект, сценарий, канал, портфолио — топ-спикеры разберут и дадут конкретные шаги. По записи, 30 минут, один-на-один. Доступно с тарифа PRO.",
    icon: Star,
  },
  {
    tag: "B2B Match Zone",
    title: "Встречи бренд × автор × студия",
    desc: "15-минутные слоты с предварительным матчингом. Без менеджеров, бриф-сессий и пустых разговоров. Бронируете слоты за 14 дней до форума через личный кабинет.",
    icon: Users,
  },
  {
    tag: "Tech Expo",
    title: "Выставка оборудования и AI-инструментов",
    desc: "Камеры, свет, линзы, гимбалы, LED-экраны, рабочие станции, AI-сервисы и софт. Можно потрогать, протестировать, поговорить с инженерами и получить индустриальные цены.",
    icon: Camera,
  },
  {
    tag: "Разбор",
    title: "Разбор вашего видео",
    desc: "Принесите ролик — топы разберут по кадрам и подскажут, что улучшить.",
    icon: Video,
  },
  {
    tag: "Afterparty",
    title: "Вечерний нетворкинг",
    desc: "Где закрывается половина контрактов и заключаются новые. RESET-формат от организатора.",
    icon: Mic2,
  },
  {
    tag: "Контакты",
    title: "Ротация QR-визиток",
    desc: "Ваша визитка показывается на экранах форума. Все контакты — после клика.",
    icon: QrCode,
  },
  {
    tag: "Съёмка",
    title: "Съёмка визиток актёров",
    desc: "Профессиональная съёмка актёрских визиток прямо на форуме. Моментальный результат для портфолио.",
    icon: Film,
  },
];

export default function FeaturesSection() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDesc, setEditingDesc] = useState(false);
  const [title, setTitle] = useState("Десять особенностей форума");
  const [desc, setDesc] = useState("VidMK26 спроектирован как набор инструментов: каждая зона — это конкретная польза, которую вы уносите с собой в виде контактов, знаний и контрактов.");

  useEffect(() => {
    base44.auth.me().then((user) => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
  }, []);

  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Что есть на форуме
        </span>
        {editingTitle && isAdmin ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setEditingTitle(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setEditingTitle(false);
            }}
            className="bg-black/70 border border-primary/50 rounded px-3 py-2 text-[clamp(28px,4vw,64px)] font-display font-black uppercase mb-3 w-full focus:outline-none focus:border-primary"
            autoFocus
          />
        ) : (
          <h2 
            className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3 cursor-pointer hover:text-primary/80 transition-colors"
            onClick={() => isAdmin && setEditingTitle(true)}
          >
            {title}
          </h2>
        )}
        {editingDesc && isAdmin ? (
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            onBlur={() => setEditingDesc(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setEditingDesc(false);
            }}
            className="bg-black/70 border border-primary/50 rounded px-3 py-2 text-base text-white/80 mb-10 max-w-[650px] w-full resize-none h-24 focus:outline-none focus:border-primary"
            autoFocus
          />
        ) : (
          <p 
            className="text-base text-white/50 mb-10 max-w-[650px] leading-relaxed cursor-pointer hover:text-white/70 transition-colors"
            onClick={() => isAdmin && setEditingDesc(true)}
          >
            {desc}
          </p>
        )}
        {isAdmin && (
         <div className="text-[10px] text-white/40 mb-6">💡 Кликните на заголовок или описание для редактирования</div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[.15em] uppercase text-primary font-bold mb-1">{f.tag}</div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-tight leading-tight">{f.title}</h3>
                </div>
              </div>
              <p className="text-xs text-white/45 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}