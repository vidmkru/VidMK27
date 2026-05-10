import React, { useState, useEffect } from "react";
import { Mic2, Users, Video, Zap, QrCode, Film, Camera, Star } from "lucide-react";
import { base44 } from "@/api/base44Client";

const DEFAULT_FEATURES = [
  {
    id: "01",
    tag: "Зал инвестиций",
    title: "Питчинг проектов инвесторам и платформам",
    desc: "Авторы кино, сериалов, YouTube-проектов и AI-стартапов выходят на сцену и презентуют идеи инвесторам, продюсерам и онлайн-кинотеатрам. Реальные деньги, реальные сделки — каждый год несколько проектов получают финансирование прямо в зале.",
    icon: Zap,
  },
  {
    id: "02",
    tag: "Менторы",
    title: "Зал менторов: личная консультация",
    desc: "Принесите свой проект, сценарий, канал, портфолио — топ-спикеры разберут и дадут конкретные шаги. По записи, 30 минут, один-на-один. Доступно с тарифа PRO.",
    icon: Star,
  },
  {
    id: "03",
    tag: "B2B Match Zone",
    title: "Встречи бренд × автор × студия",
    desc: "15-минутные слоты с предварительным матчингом. Без менеджеров, бриф-сессий и пустых разговоров. Бронируете слоты за 14 дней до форума через личный кабинет.",
    icon: Users,
  },
  {
    id: "04",
    tag: "Tech Expo",
    title: "Выставка оборудования и AI-инструментов",
    desc: "Камеры, свет, линзы, гимбалы, LED-экраны, рабочие станции, AI-сервисы и софт. Можно потрогать, протестировать, поговорить с инженерами и получить индустриальные цены.",
    icon: Camera,
  },
  {
    id: "05",
    tag: "Разбор",
    title: "Разбор вашего видео",
    desc: "Принесите ролик — топы разберут по кадрам и подскажут, что улучшить.",
    icon: Video,
  },
  {
    id: "06",
    tag: "Afterparty",
    title: "Вечерний нетворкинг",
    desc: "Где закрывается половина контрактов и заключаются новые. RESET-формат от организатора.",
    icon: Mic2,
  },
  {
    id: "07",
    tag: "Контакты",
    title: "Ротация QR-визиток",
    desc: "Ваша визитка показывается на экранах форума. Все контакты — после клика.",
    icon: QrCode,
  },
  {
    id: "08",
    tag: "Съёмка",
    title: "Съёмка визиток актёров",
    desc: "Профессиональная съёмка актёрских визиток прямо на форуме. Моментальный результат для портфолио.",
    icon: Film,
  },
];

function FeatureCard({ feature, isAdmin, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [tag, setTag] = useState(feature.tag);
  const [title, setTitle] = useState(feature.title);
  const [desc, setDesc] = useState(feature.desc);

  const handleSave = () => {
    if (title.trim()) {
      onUpdate(feature.id, { tag: tag.trim(), title: title.trim(), desc: desc.trim() });
    }
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleSave();
    } else if (e.key === "Escape") {
      setEditing(false);
      setTag(feature.tag);
      setTitle(feature.title);
      setDesc(feature.desc);
    }
  };

  const Icon = feature.icon;

  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors flex flex-col gap-4 group relative">
      {editing && isAdmin ? (
        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-black/70 border border-primary/50 rounded px-2 py-1 text-[10px] text-primary font-bold w-full focus:outline-none focus:border-primary"
            placeholder="Тег"
          />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-black/70 border border-primary/50 rounded px-2 py-1 text-sm text-white font-bold w-full focus:outline-none focus:border-primary"
            placeholder="Заголовок"
          />
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-black/70 border border-primary/50 rounded px-2 py-1 text-xs text-white/80 resize-none h-20 w-full focus:outline-none focus:border-primary"
            placeholder="Описание"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-primary text-black text-xs font-bold px-2 py-1.5 rounded hover:bg-white transition-colors"
            >
              Сохранить
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setTag(feature.tag);
                setTitle(feature.title);
                setDesc(feature.desc);
              }}
              className="flex-1 bg-white/10 text-white text-xs font-bold px-2 py-1.5 rounded hover:bg-white/20 transition-colors"
            >
              Отмена
            </button>
          </div>
          <div className="text-[10px] text-white/40">Ctrl+Enter = сохранить, Esc = отмена</div>
        </div>
      ) : (
        <>
          {feature.id === "01" && (
            <img src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/2ac07ec0b_f_62564a2c35572acf11.jpg" alt="VidMK" className="absolute bottom-4 right-4 h-6 opacity-30" />
          )}
          {isAdmin && (
            <button
              onClick={() => setEditing(true)}
              className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-white/40 hover:text-primary text-xs"
            >
              ✎
            </button>
          )}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] tracking-[.15em] uppercase text-primary font-bold mb-1">{tag}</div>
              <h3 className="font-display text-sm font-bold uppercase tracking-tight leading-tight">{title}</h3>
            </div>
          </div>
          <p className="text-xs text-white/45 leading-relaxed">{desc}</p>
        </>
      )}
    </div>
  );
}

export default function FeaturesSection() {
  const [features, setFeatures] = useState(DEFAULT_FEATURES);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    base44.auth.me().then((user) => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
  }, []);

  const handleUpdate = (id, data) => {
    setFeatures(features.map((f) => (f.id === id ? { ...f, ...data } : f)));
  };

  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Что есть на форуме
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3">
          10 особенностей <span className="text-primary">форума</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[650px] leading-relaxed">
          VidMK26 спроектирован как набор инструментов: каждая зона — это конкретная польза, которую вы уносите с собой в виде контактов, знаний и контрактов.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <FeatureCard key={f.id} feature={f} isAdmin={isAdmin} onUpdate={handleUpdate} />
          ))}
        </div>
      </div>
    </section>
  );
}