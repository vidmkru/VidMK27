import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Plus, X } from "lucide-react";

const DEFAULT_THEMES = [
  { id: "01", title: "AI-видеопроизводство в РФ", desc: "Sora, Runway, Kling, Veo, Pika — реальный стек продакшна 2026." },
  { id: "02", title: "Виртуальный продакшн и LED-волюм", desc: "Технология ICVFX, реальные площадки в РФ, кейсы съёмок." },
  { id: "03", title: "Сценарий: от логлайна до сериала", desc: "Сценарные комнаты, питчинг идей, разбор логлайнов от шоураннеров." },
  { id: "04", title: "Документалистика и Dok-сериалы", desc: "Рынок, питчинги, дистрибуция, копродукция." },
  { id: "05", title: "Reels-фабрика бренда", desc: "Как поставить производство 30+ рилсов в месяц без выгорания." },
  { id: "06", title: "YouTube как бизнес", desc: "Юнит-экономика канала, продюсер, команда, спонсоры." },
  { id: "07", title: "VK Видео: новая экономика", desc: "Монетизация, RPM, продвижение, переезд аудитории." },
  { id: "08", title: "Brand Integration 2.0", desc: "Как авторы и бренды пишут интеграции, которые не пролистывают." },
  { id: "09", title: "Производство рекламного ролика", desc: "Бриф → смета → съёмка → постпродакшн. Прозрачно, по этапам." },
  { id: "10", title: "Юридические аспекты видео", desc: "Авторское право, дипфейки, договоры с авторами, использование AI." },
  { id: "11", title: "Стриминг и онлайн-кинотеатры", desc: "KION, Кинопоиск, Premier, Okko — кому что продают и за сколько." },
  { id: "12", title: "Музыка в видео и саунд-дизайн", desc: "Лицензирование, AI-музыка, работа с композиторами." },
  { id: "13", title: "Цветокоррекция и грейдинг", desc: "DaVinci, look-development, LUT, AI-грейдинг — что реально работает." },
  { id: "14", title: "Мобильный продакшн", desc: "Что снимают на iPhone и Android, какие проекты выходят на ТВ." },
  { id: "15", title: "UGC и пользовательский контент", desc: "Как бренды и медиа работают с UGC, лицензирование, подбор." },
  { id: "16", title: "Подкасты и видеоподкасты", desc: "Студия, гости, продвижение, монетизация в РФ." },
  { id: "17", title: "Стримы и игровой контент", desc: "Twitch, VK Play, киберспорт, бренды и стримеры." },
  { id: "18", title: "Региональный продакшн", desc: "Как студии вне Москвы работают с федеральными брендами." },
  { id: "19", title: "Карьера и команды", desc: "HR, фриланс vs in-house, ставки, найм продюсеров и режиссёров." },
  { id: "20", title: "Дистрибуция короткого метра", desc: "Фестивали, питчинги, продажи, путь короткометражки." },
  { id: "21", title: "Деньги в видео-индустрии", desc: "Гранты, инвестиции, частные деньги, господдержка кино." },
  { id: "22", title: "Будущее видео: 2027", desc: "Куда движется индустрия — взгляд CEO, продюсеров и тех-визионеров." },
];

function ThemeCard({ theme, isAdmin, onUpdate, onDelete, isLast = false }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(theme.title);
  const [desc, setDesc] = useState(theme.desc);

  const handleSave = () => {
    if (title.trim()) {
      onUpdate(theme.id, { title: title.trim(), desc: desc.trim() });
    }
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleSave();
    } else if (e.key === "Escape") {
      setEditing(false);
      setTitle(theme.title);
      setDesc(theme.desc);
    }
  };

  if (isLast) {
    return (
      <div className="px-4 py-6 bg-primary rounded-lg flex flex-col justify-between h-full">
        <div>
          <div className="font-display text-sm font-black uppercase tracking-tight text-black">
            Полное расписание
          </div>
          <div className="text-[12px] mt-3 leading-tight text-black/70">
            100 выступлений за 2 дня
          </div>
        </div>
        <a
          href="https://rasp.vidmk.ru/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-[11px] font-bold text-black hover:underline transition-colors"
        >
          К расписанию →
        </a>
      </div>
    );
  }

  return (
    <div className={`px-4 py-3 transition-colors group border rounded-lg bg-[#050505] border-transparent hover:border-white/10`}
      style={{ backgroundColor: editing ? "rgba(255,255,255,0.05)" : undefined }}>
      {editing && isAdmin ? (
        <div className="flex flex-col gap-2">
           <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="bg-black/70 border border-primary/50 rounded px-2 py-1.5 text-xs text-white font-bold w-full focus:outline-none focus:border-primary"
            autoFocus
           />
           <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="bg-black/70 border border-primary/50 rounded px-2 py-1.5 text-[11px] text-white/80 resize-none h-14 w-full focus:outline-none focus:border-primary"
           />
           <div className="text-[10px] text-white/40 mt-1">Ctrl+Enter или потеря фокуса = сохранить</div>
        </div>
      ) : (
        <div className="cursor-pointer" onClick={() => isAdmin && setEditing(true)}>
           <div className="font-display text-xs font-bold uppercase tracking-tight text-white group-hover:text-primary transition-colors">
             {title}
           </div>
           <div className="text-[11px] mt-1 leading-tight line-clamp-2 text-white/35">{desc}</div>
           {isAdmin && (
             <button
               onClick={(e) => {
                 e.stopPropagation();
                 onDelete(theme.id);
               }}
               className="mt-2 text-[10px] text-white/30 hover:text-red-400 transition-colors"
             >
               ✕ Удалить
             </button>
           )}
        </div>
      )}
    </div>
  );
}

export default function KeyThemeSection() {
  const [themes, setThemes] = useState(DEFAULT_THEMES);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    base44.auth.me().then((user) => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
  }, []);

  const displayedThemes = !showAll ? themes.slice(0, 8) : themes;

  const handleAdd = () => {
    const newId = (Math.max(...themes.map((t) => parseInt(t.id) || 0)) + 1).toString().padStart(2, "0");
    setThemes([...themes, { id: newId, title: "Новая тема", desc: "Описание..." }]);
  };

  const handleUpdate = (id, data) => {
    setThemes(themes.map((t) => (t.id === id ? { ...t, ...data } : t)));
  };

  const handleDelete = (id) => {
    setThemes(themes.filter((t) => t.id !== id));
  };

  return (
    <section className="py-16 md:py-20 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
            Направления и <span className="text-primary">темы</span>
          </h2>
          <div className="flex items-center gap-3">
            <a
              href="https://rasp.vidmk.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary/40 text-primary font-bold text-sm px-4 py-2 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors"
            >
              Расписание форума
            </a>
            {isAdmin && (
              <button
                onClick={handleAdd}
                className="flex items-center gap-2 bg-primary text-black font-bold text-sm px-4 py-2 rounded-full hover:bg-white transition-colors"
              >
                <Plus className="w-4 h-4" /> Тема
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 bg-white/[0.05] rounded-2xl overflow-hidden p-px">
          {displayedThemes.map((t, idx) => (
            <ThemeCard 
              key={t.id} 
              theme={t} 
              isAdmin={isAdmin} 
              onUpdate={handleUpdate} 
              onDelete={handleDelete}
              isLast={showAll && idx === displayedThemes.length - 1}
            />
          ))}
        </div>

        {!showAll && themes.length > 8 && (
          <button
            onClick={() => setShowAll(true)}
            className="mt-4 w-full bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold text-sm py-3 rounded-full transition-colors"
          >
            Показать больше
          </button>
        )}
      </div>
    </section>
  );
}