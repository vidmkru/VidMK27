import React, { useState, useEffect } from "react";
import { ChevronDown, Play, Users, Calendar, MapPin, Star, Zap, Film, Camera, Mic, Tv, Monitor, TrendingUp } from "lucide-react";

const SPEAKERS = [
  { name: "Ольга Никулина", role: "Креативный продюсер «Аутсорс», «Трасса», «Пищеблок»", tg: "https://t.me/zero_insd" },
  { name: "Людмила Мардер", role: "Руководитель юридического отдела онлайн-кинотеатра Окко", tg: "#" },
  { name: "Дмитрий Якунин", role: "Генеральный директор «Movie Start», продюсер", tg: "#" },
  { name: "Наталья Ганичева", role: "Руководитель правового отдела кинодистрибуции ГПМ КИТ", tg: "#" },
  { name: "Юлия Сычева", role: "Управляющий партнер юридической фирмы Lumieres", tg: "#" },
  { name: "Илья Гончаренко", role: "Основатель INSTADIUM, организатор крупнейших конференций", tg: "#" },
  { name: "Илья Корнеев", role: "Управляющий партнер, креативное агентство Affect", tg: "#" },
  { name: "Сергей Маевский", role: "Продюсер студии YBW и онлайн-кинотеатра START", tg: "#" },
  { name: "Антон Шавкеро", role: "Режиссёр, арт-директор и сооснователь студии CLAN", tg: "#" },
  { name: "Давид Кочаров", role: "Генеральный продюсер PREMIER и RUTUBE", tg: "#" },
  { name: "МихаиЛ врубель", role: "Продюсер, основатель кинокомпании «Водород»", tg: "#" },
  { name: "Михаил Зубко", role: "Сценарист и продюсер «Кентавр», «Первый на Олимпе»", tg: "#" },
];

const THEMES = [
  { num: "01", title: "Жанры и форматы 2026–2027" },
  { num: "02", title: "Успешный питчинг и привлечение денег" },
  { num: "03", title: "Продажа сценария: от идеи до сделки" },
  { num: "04", title: "AI в рекламе и кино" },
  { num: "05", title: "Контент-заводы. AI автоматизация" },
  { num: "06", title: "Управление продакшеном. Реальность 2026" },
  { num: "07", title: "Юридические вопросы в AI" },
  { num: "08", title: "Дистрибьюция кино и сериалов" },
  { num: "09", title: "Монетизация блогера и автора" },
  { num: "10", title: "Алгоритмы удержания зрителя сегодня" },
  { num: "11", title: "Видеомаркетинг. Эффективность бюджета" },
  { num: "12", title: "Эволюция визуала в кино и рекламе" },
  { num: "13", title: "Микродрамы. Экологичность контента" },
  { num: "14", title: "Шоу, подкасты, блоги" },
  { num: "15", title: "Инхаус контент-отделы бренда" },
  { num: "16", title: "Инвестиции в кино: доходность и риски" },
  { num: "17", title: "Кейсы года: разбор проектов" },
  { num: "18", title: "Постпродакшн и AI: монтаж, VFX, звук, цвет" },
  { num: "19", title: "Региональные съемки и экспорт контента" },
  { num: "20", title: "Шоураннер: управление творчеством" },
  { num: "21", title: "Документальное кино: новый рассвет жанра" },
  { num: "22", title: "Как фаундерам привлекать инвестиции" },
];

const HALLS = [
  { num: "1", title: "Панельные дискуссии", desc: "Главная площадка для отраслевых обсуждений с участием топовых экспертов. Ключевые вопросы кино и рекламы: финансирование, дистрибуция, международные рынки, ИИ." },
  { num: "2", title: "Лекции про кино", desc: "Пространство для кино во всех проявлениях — от авторского до коммерческого. Топовые режиссёры и продюсеры обсуждают творческие, юридические и продюсерские аспекты." },
  { num: "3", title: "Реклама и продвижение", desc: "Зал рекламной индустрии: от креатива до монетизации. Влияние ИИ на рекламу, тренды, контент и платформы." },
  { num: "4", title: "Практика", desc: "Максимум прикладного опыта: мастер-классы, разборы и демонстрации от практиков индустрии." },
  { num: "5", title: "Постпродакшн", desc: "Монтаж, звук, цвет, VFX и продюсирование поста. Трансформация индустрии под влиянием ИИ и новые инструменты." },
  { num: "6", title: "Инвест-зал / Питчинг", desc: "Площадка для инвестиций в кино- и видеоиндустрию. Честный диалог инвесторов и представителей киноиндустрии." },
  { num: "7", title: "Бренды", desc: "Зал для бизнес-задач брендов и маркетинговых команд. Создание контента, работа с видео, внутренние процессы." },
  { num: "8", title: "Управление", desc: "Для руководителей, продюсеров и топ-менеджеров. Управление бизнесом: финансы, тендеры, маркетинг, юридика и ИИ." },
];

const TAGS = ["#кино", "#видеомаркетинг", "#ролики youtube", "#нейроконтент", "#мобильное видео", "#сериалы", "#рекламу", "#reels", "#визуальные эффекты", "#трансляции"];

const STATS = [
  { val: "5000+", label: "зрителей онлайн" },
  { val: "3000+", label: "участников" },
  { val: "8", label: "залов" },
  { val: "200+", label: "спикеров" },
  { val: "2", label: "дня" },
];

function Ticker() {
  const text = "КИНО · ВИДЕО · AI · REELS · SHORTS · ПРОДАКШН · НЕЙРОСЕТИ · МОНТАЖ · VFX · РЕЖИССУРА · СЦЕНАРИЙ · АНИМАЦИЯ · ";
  return (
    <div className="border-y border-white/10 py-3 overflow-hidden bg-black">
      <div className="flex whitespace-nowrap" style={{ animation: "scroll 30s linear infinite" }}>
        {[...Array(3)].map((_, i) => (
          <span key={i} className="text-white/40 text-xs tracking-[.2em] uppercase font-text mr-8">{text}</span>
        ))}
      </div>
    </div>
  );
}

function HallCard({ hall, open, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-left px-6 py-5 flex items-center gap-5 hover:bg-white/5 transition-colors group border-b border-white/10"
    >
      <span className="font-display text-3xl text-primary/30 font-black group-hover:text-primary transition-colors w-10 shrink-0">{hall.num}</span>
      <div className="flex-1 min-w-0">
        <h3 className="font-display text-base uppercase font-bold tracking-tight leading-tight">{hall.title}</h3>
        {open && <p className="text-sm text-white/55 leading-relaxed mt-2">{hall.desc}</p>}
      </div>
      <ChevronDown className={`w-4 h-4 text-white/30 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
    </button>
  );
}

export default function VidmkCreators() {
  const [openHall, setOpenHall] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    const endDate = new Date("2026-05-29T10:00:00");
    const tick = () => {
      const now = new Date();
      const diff = endDate - now;
      if (diff <= 0) return;
      setDays(Math.floor(diff / 86400000));
      setHours(Math.floor((diff % 86400000) / 3600000));
      setMins(Math.floor((diff % 3600000) / 60000));
      setSecs(Math.floor((diff % 60000) / 1000));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const visibleSpeakers = showMore ? SPEAKERS : SPEAKERS.slice(0, 6);

  return (
    <div className="min-h-screen bg-black text-white font-text">

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1536240478700-b869ad10e128?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />

        {/* Gold blur */}
        <div className="absolute w-96 h-96 rounded-full bg-primary/20 blur-[120px] top-1/3 left-1/4 pointer-events-none" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 text-center py-20">
          {/* Logo */}
          <div className="mb-10">
            <div className="font-display text-5xl md:text-7xl font-black tracking-tight leading-none">
              <span className="text-white">Vid</span><span className="text-primary">MK</span><span className="text-white">26</span>
            </div>
            <div className="text-white/50 text-sm tracking-[.2em] uppercase mt-2 font-text">Форум создателей кино и видео</div>
          </div>

          <h1 className="font-display text-[clamp(32px,5vw,80px)] font-black uppercase leading-[1] tracking-tight mb-6">
            Ежегодный форум<br />
            <span className="text-white/40">и</span> главная площадка<br />
            <span className="text-white/40">создателей кино и видео</span>
          </h1>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {[
              { icon: Calendar, text: "29–30 мая 2026" },
              { icon: MapPin, text: "Москва + Онлайн" },
              { icon: Star, text: "Soluxe Hotel Moscow" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm text-white/80">
                <Icon className="w-3.5 h-3.5 text-primary" />
                {text}
              </div>
            ))}
          </div>

          {/* Countdown */}
          <div className="flex gap-6 justify-center mb-10">
            {[
              { val: days, label: "дней" },
              { val: hours, label: "часов" },
              { val: mins, label: "минут" },
              { val: secs, label: "секунд" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center min-w-[60px]">
                <div className="font-display text-4xl md:text-6xl font-black text-primary tabular-nums leading-none">{val}</div>
                <div className="text-[11px] text-white/40 uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>

          <a
            href="https://vidmk.ru/#price"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
          >
            Билеты
          </a>

          <div className="mt-8 flex gap-4 justify-center">
            <a href="https://t.me/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">Telegram</a>
            <a href="https://vk.com/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">VK</a>
            <a href="https://www.youtube.com/@VidMK" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">YouTube</a>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <Ticker />

      {/* STATS */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {STATS.map((s) => (
              <div key={s.label} className="bg-[#050505] px-6 py-8 text-center">
                <div className="font-display text-4xl font-black text-primary leading-none">{s.val}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WILL BE THERE */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Кто будет?
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
                Профессионалы <span className="text-primary">кино и видео</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {["Маркетологи", "Блогеры", "Мобильные креаторы", "CG-специалисты", "Видеомейкеры", "Продюсеры", "Предприниматели", "Владельцы продакшнов", "Сценаристы", "Монтажеры", "Режиссеры"].map((r) => (
                  <span key={r} className="px-3 py-1.5 border border-white/15 rounded-full text-sm text-white/70 hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                    {r}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800&q=80"
                alt="Forum participants"
                className="w-full rounded-2xl object-cover aspect-video opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
              <div className="absolute bottom-4 left-4 right-4 flex gap-4 flex-wrap">
                <a href="https://vidmk.ru/uchastniki" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
                  Список компаний
                </a>
                <a href="https://t.me/+oZ8kw0zju91mYWMy" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 text-white font-bold text-sm px-5 py-2.5 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
                  Pre-party чат
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER TAGS */}
      <section className="py-8 bg-[#050505] overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap" style={{ animation: "scroll 20s linear infinite" }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} className="inline-flex gap-6 mr-6 text-white/25 text-sm tracking-widest uppercase font-display">
              {TAGS.map((t) => <span key={t} className="mr-8 text-white/30 hover:text-primary transition-colors cursor-default">{t}</span>)}
            </span>
          ))}
        </div>
      </section>

      {/* WHAT'S AT THE FORUM */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Что есть на форуме?
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-10">
            Всё что нужно для <span className="text-primary">роста</span>.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Star, title: "Зал менторов", desc: "Персональная работа с экспертами для владельцев PRO и VIP билетов" },
              { icon: Users, title: "Нетворкинг", desc: "Организованная среда для полезных контактов и коллабораций" },
              { icon: Mic, title: "Лекции от топов", desc: "Максимально глубокая проработка разнонаправленных тем индустрии" },
              { icon: Zap, title: "Практика", desc: "Мастер-классы, разборы и демонстрации от практиков" },
              { icon: TrendingUp, title: "Инвест-зал", desc: "Площадка для встреч инвесторов и представителей киноиндустрии" },
              { icon: Film, title: "Питчинг проектов", desc: "Представьте свой проект профессиональному сообществу" },
              { icon: Camera, title: "Выставка техники", desc: "Новейшее оборудование для кино- и видеопроизводства" },
              { icon: Monitor, title: "Virtual Production", desc: "Студия виртуального производства — будущее уже здесь" },
              { icon: Tv, title: "Зал разборов", desc: "Разбор логлайнов и проектов от ведущих экспертов индустрии" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors">
                <Icon className="w-5 h-5 text-primary mb-4" />
                <h3 className="font-display text-base uppercase font-bold tracking-tight mb-2">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAM THEMES */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Главные темы форума
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
                <span className="text-primary">22</span> ключевые темы.
              </h2>
            </div>
            <a href="https://rasp.vidmk.ru/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors">
              Программа форума →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {THEMES.map((t) => (
              <div key={t.num} className="bg-[#050505] px-6 py-4 flex items-center gap-4 hover:bg-white/5 transition-colors group">
                <span className="font-display text-xl text-primary/25 font-black group-hover:text-primary transition-colors w-10 shrink-0">{t.num}</span>
                <span className="text-sm text-white/70 leading-snug group-hover:text-white transition-colors">{t.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 HALLS */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-10">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Карта форума
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              <span className="text-primary">8 залов</span> — полное погружение.
            </h2>
            <p className="text-base text-white/55 leading-relaxed">Нажмите на зал, чтобы узнать подробнее.</p>
          </div>

          <div className="border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/10">
            {HALLS.map((hall) => (
              <HallCard
                key={hall.num}
                hall={hall}
                open={openHall === hall.num}
                onToggle={() => setOpenHall(openHall === hall.num ? null : hall.num)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SPEAKERS */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Спикеры
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
                <span className="text-primary">200+</span> спикеров,<br />с каждым — можно поговорить.
              </h2>
            </div>
            <a href="https://rasp.vidmk.ru/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors">
              Все спикеры →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleSpeakers.map((s) => (
              <div key={s.name} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 hover:border-primary/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div className="font-display text-sm uppercase font-bold tracking-tight mb-1">{s.name}</div>
                <div className="text-xs text-white/45 leading-relaxed">{s.role}</div>
              </div>
            ))}
          </div>

          {SPEAKERS.length > 6 && (
            <div className="text-center mt-8">
              <button
                onClick={() => setShowMore(!showMore)}
                className="inline-flex items-center gap-2 border border-white/20 text-white/60 font-text text-sm px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-colors"
              >
                {showMore ? "Свернуть" : `Показать ещё ${SPEAKERS.length - 6}`}
                <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }} />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />29–30 мая · Москва
          </span>
          <h2 className="font-display text-[clamp(36px,5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-6">
            Встретимся на<br /><span className="text-primary">VidMK26</span>.
          </h2>
          <p className="text-base text-white/55 max-w-[500px] mx-auto mb-10 leading-relaxed">
            Soluxe Hotel Moscow. Количество мест ограничено — успей забрать свой билет по лучшей цене.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://vidmk.ru/#price" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              Купить билет
            </a>
            <a href="https://rasp.vidmk.ru/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
              Программа
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050505] border-t border-white/10 py-10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl font-black text-white">Vid<span className="text-primary">MK</span>26</div>
            <div className="text-xs text-white/30 mt-1">Форум создателей кино и видео</div>
          </div>
          <div className="flex gap-6">
            <a href="https://t.me/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">Telegram</a>
            <a href="https://vk.com/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">VK</a>
            <a href="https://www.youtube.com/@VidMK" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">YouTube</a>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">vidmk.ru</a>
          </div>
          <div className="text-xs text-white/25">© 2026 VidMK. 29–30 мая · Soluxe Hotel Moscow</div>
        </div>
      </footer>
    </div>
  );
}