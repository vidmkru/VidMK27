import React, { useState, useEffect } from "react";
import { ChevronDown, Calendar, MapPin, Star, Users, Send, Mail, ExternalLink } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import TicketFormModal from "../components/vidmk/TicketFormModal";

// ─── DATA ────────────────────────────────────────────────────────────────────

const STATS = [
  { val: "5000+", label: "зрителей онлайн" },
  { val: "3000+", label: "участников" },
  { val: "8", label: "залов" },
  { val: "200+", label: "спикеров" },
  { val: "2", label: "дня" },
];

const HALLS = [
  { num: "1", title: "Кино и сериалы", icon: "🎬", desc: "Производство, питчинг, дистрибуция. Продюсеры, режиссёры, сценаристы — как делается кино сегодня." },
  { num: "2", title: "Реклама и бренды", icon: "📢", desc: "Видеомаркетинг, бренд-контент, интеграции. Как бренды работают с видео в 2026." },
  { num: "3", title: "AI и технологии", icon: "🤖", desc: "Нейросети, автоматизация, VFX, виртуальное производство. Будущее индустрии уже здесь." },
  { num: "4", title: "Постпродакшн", icon: "🎛️", desc: "Монтаж, звук, цвет, VFX. Практика и инструменты для мастеров поста." },
  { num: "5", title: "Блогеры и Reels", icon: "📱", desc: "Короткие форматы, алгоритмы, монетизация. Как растить аудиторию и зарабатывать." },
  { num: "6", title: "Зал инвестиций", icon: "💰", desc: "Питчинг проектов, инвесторы, гранты. Где найти финансирование для вашего кино." },
  { num: "7", title: "Менторы и консультации", icon: "🧠", desc: "Личные встречи с топовыми экспертами. Только для PRO и VIP." },
  { num: "8", title: "Управление продакшном", icon: "⚙️", desc: "Как вести студию, тендеры, маркетинг, юридика, ИИ в управлении." },
];

const FEATURES = [
  { emoji: "🎤", title: "Питчинг проектов", desc: "Представьте свой проект перед инвесторами и продюсерами" },
  { emoji: "🧠", title: "Зал менторов", desc: "Личные консультации с топовыми экспертами индустрии" },
  { emoji: "🤝", title: "Встречи с клиентами", desc: "Специальная зона для деловых переговоров и знакомств" },
  { emoji: "🌙", title: "Вечерний нетворкинг", desc: "Неформальное общение после основной программы" },
  { emoji: "🎬", title: "Разбор ваших видео", desc: "Эксперты разберут ваш контент и дадут конкретные советы" },
  { emoji: "📝", title: "Прожарка логлайнов", desc: "Публичный разбор ваших сценарных идей перед залом" },
  { emoji: "📇", title: "Ротация QR-визиток", desc: "Ваша визитка транслируется на экранах форума 2 дня" },
  { emoji: "🎭", title: "Съёмка визиток актёров", desc: "Профессиональная фотосессия для актёрского портфолио" },
];

const ECOSYSTEM = [
  { title: "VidMK Club", desc: "Закрытый клуб продакшнов — нетворкинг, заказы, коллаборации круглый год", url: "https://t.me/vidmkru" },
  { title: "VidMK Academy", desc: "Онлайн-курсы и мастер-классы от спикеров форума", url: "https://vidmk.ru" },
  { title: "VidMK Awards", desc: "Ежегодная премия лучших видеопроектов России", url: "https://vidmk.ru" },
  { title: "VidMK Media", desc: "Медиа об индустрии кино и видео: интервью, разборы, новости", url: "https://t.me/vidmkru" },
];

const ORGANIZER_QUOTE = "Мы создали VidMK, потому что сами были на месте тех, кто не знал, где найти клиентов, подрядчиков и деньги на проект. Форум — это не конференция. Это живая среда, где за два дня вы найдёте всё нужное для роста: знания, связи, вдохновение и сделки.";

const PARTNER_PACKAGES = [
  {
    price: "350 000 ₽",
    title: "Стандартная интеграция",
    features: [
      "Логотип на главной сцене и экранах форума",
      "Упоминание в 3 постах в TG-канале (40 000+ подписчиков)",
      "Баннер в нетворкинг-зоне",
      "Стенд 6 м² в холле форума",
      "5 билетов PRO для команды",
      "Логотип в email-рассылке (80 000+ контактов)",
    ],
  },
  {
    price: "550 000 ₽",
    title: "Расширенная интеграция",
    badge: "Рекомендуем",
    features: [
      "Всё из стандартного пакета",
      "Именной зал или сцена (брендинг пространства)",
      "15-минутный слот в программе форума",
      "Эксклюзивный пост-интервью с основателем в медиа VidMK",
      "Стенд 12 м² в главном холле",
      "10 билетов VIP для команды и клиентов",
      "Ротация ролика на экранах 2 дня",
      "Партнёрский материал в записях всех лекций",
    ],
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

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
      className="w-full text-left px-6 py-5 flex items-center gap-5 hover:bg-white/5 transition-colors group border-b border-white/10 last:border-b-0"
    >
      <span className="text-2xl w-10 shrink-0">{hall.icon}</span>
      <div className="flex-1 min-w-0">
        <h3 className="font-display text-base uppercase font-bold tracking-tight leading-tight">{hall.title}</h3>
        {open && <p className="text-sm text-white/55 leading-relaxed mt-2">{hall.desc}</p>}
      </div>
      <ChevronDown className={`w-4 h-4 text-white/30 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
    </button>
  );
}

const URL_REGEX = /(https?:\/\/[^\s]+)/g;
function renderAnswer(text) {
  return text.split("\n").map((line, li) => (
    <span key={li}>
      {li > 0 && <br />}
      {line.split(URL_REGEX).map((part, pi) =>
        URL_REGEX.test(part) ? (
          <a key={pi} href={part} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity break-all">{part}</a>
        ) : part
      )}
    </span>
  ));
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

export default function VidmkCreators() {
  const [openHall, setOpenHall] = useState(null);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);
  const [secs, setSecs] = useState(0);
  const [speakers, setSpeakers] = useState([]);
  const [showMore, setShowMore] = useState(false);
  const [faqItems, setFaqItems] = useState([]);
  const [modalTicket, setModalTicket] = useState(null);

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

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true }, "order", 50).then(setSpeakers).catch(() => {});
    base44.entities.FAQ.filter({ is_active: true }, "order", 50).then(setFaqItems).catch(() => {});
  }, []);

  const visibleSpeakers = showMore ? speakers : speakers.slice(0, 9);

  return (
    <div className="min-h-screen bg-black text-white font-text">

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1536240478700-b869ad10e128?w=1600&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        <div className="absolute w-96 h-96 rounded-full bg-primary/20 blur-[120px] top-1/3 left-1/4 pointer-events-none" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 text-center py-20">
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

          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {[
              { icon: Calendar, text: "29–30 мая 2026" },
              { icon: MapPin, text: "Москва + Онлайн" },
              { icon: Star, text: "Soluxe Hotel Moscow" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm text-white/80">
                <Icon className="w-3.5 h-3.5 text-primary" />{text}
              </div>
            ))}
          </div>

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

          <a href="#tickets" className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
            Купить билет
          </a>

          <div className="mt-8 flex gap-4 justify-center">
            <a href="https://t.me/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">Telegram</a>
            <a href="https://vk.com/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">VK</a>
            <a href="https://www.youtube.com/@VidMK" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">YouTube</a>
          </div>
        </div>
      </section>

      {/* ── TICKER ───────────────────────────────────────────────────────────── */}
      <Ticker />

      {/* ── STATS ────────────────────────────────────────────────────────────── */}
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

      {/* ── ПРОФЕССИОНАЛЫ ────────────────────────────────────────────────────── */}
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
                {["Маркетологи", "Блогеры", "Мобильные креаторы", "CG-специалисты", "Видеомейкеры", "Продюсеры", "Предприниматели", "Владельцы продакшнов", "Сценаристы", "Монтажеры", "Режиссеры", "Актёры"].map((r) => (
                  <span key={r} className="px-3 py-1.5 border border-white/15 rounded-full text-sm text-white/70 hover:border-primary/50 hover:text-primary transition-colors cursor-default">{r}</span>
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

      {/* ── КЛЮЧЕВАЯ ТЕМА ────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#050505] relative overflow-hidden">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-primary/10 blur-[140px] top-1/2 right-0 -translate-y-1/2 pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Ключевая тема форума
          </span>
          <div className="max-w-[820px]">
            <h2 className="font-display text-[clamp(28px,4.5vw,68px)] leading-[1.0] tracking-tight uppercase font-black mb-6">
              Кризис в индустрии.<br />
              <span className="text-primary">Меняемся вместе.</span>
            </h2>
            <p className="text-base text-white/60 leading-relaxed max-w-[600px]">
              Рынок кино и видео переживает трансформацию: AI меняет профессии, алгоритмы — аудиторию, а экономика — бизнес-модели. VidMK26 — это место, где мы честно говорим о вызовах и вместе ищем путь вперёд.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            {[
              { num: "1", title: "AI вытесняет профессии", desc: "Что делать специалистам, чьи навыки автоматизируются? Разбираем реальные кейсы и стратегии адаптации." },
              { num: "2", title: "Деньги уходят из контента", desc: "Бюджеты сокращаются, конкуренция растёт. Как продакшны и авторы находят новые источники дохода." },
              { num: "3", title: "Аудитория перегружена", desc: "Миллионы единиц контента ежедневно. Как пробиться через шум и создать то, что смотрят до конца." },
            ].map((item) => (
              <div key={item.num} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors">
                <div className="font-display text-5xl font-black text-primary/20 leading-none mb-4">{item.num}</div>
                <h3 className="font-display text-base uppercase font-bold tracking-tight mb-2">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8 ЗАЛОВ ──────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-10">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Карта форума
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              <span className="text-primary">8 параллельных</span> залов.
            </h2>
            <p className="text-base text-white/55 leading-relaxed">Каждый зал — отдельный трек. Нажмите, чтобы узнать подробнее.</p>
          </div>

          <div className="border border-white/10 rounded-2xl overflow-hidden">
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

      {/* ── СПИКЕРЫ ──────────────────────────────────────────────────────────── */}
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

          {speakers.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleSpeakers.map((s) => (
                  <div key={s.id} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 hover:border-primary/30 transition-colors flex gap-4">
                    {s.photo_url ? (
                      <img src={s.photo_url} alt={s.name} className="w-14 h-14 rounded-full object-cover shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-display text-sm uppercase font-bold tracking-tight mb-1">{s.name}</div>
                      <div className="text-xs text-white/45 leading-relaxed mb-2">{s.role}</div>
                      {s.tg && s.tg !== "#" && (
                        <a href={s.tg} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-primary hover:opacity-70 transition-opacity">
                          <Send className="w-3 h-3" />Telegram
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {speakers.length > 9 && (
                <div className="text-center mt-8">
                  <button
                    onClick={() => setShowMore(!showMore)}
                    className="inline-flex items-center gap-2 border border-white/20 text-white/60 text-sm px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-colors"
                  >
                    {showMore ? "Свернуть" : `Показать ещё ${speakers.length - 9}`}
                    <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? "rotate-180" : ""}`} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-white/30 text-sm">Спикеры скоро будут объявлены</div>
          )}
        </div>
      </section>

      {/* ── 10 ФИШЕК ─────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Только на VidMK
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-10">
            Фишки <span className="text-primary">форума</span>.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors">
                <div className="text-3xl mb-4">{f.emoji}</div>
                <h3 className="font-display text-sm uppercase font-bold tracking-tight mb-2">{f.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── БИЛЕТЫ ───────────────────────────────────────────────────────────── */}
      <section id="tickets" className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Билеты
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              Выберите <span className="text-primary">свой формат</span> участия.
            </h2>
            <div className="inline-block bg-primary/10 border border-dashed border-primary rounded-[10px] px-3.5 py-2.5 text-xs text-primary font-semibold tracking-wider mb-10">
              ⚡ Текущие цены действуют до 15 мая 2026.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* ONLINE */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/15 hover:-translate-y-1 transition-all relative">
              <div className="absolute -top-3 right-6 bg-white/10 border border-white/20 text-white/70 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">Online</div>
              <div className="font-display text-3xl font-black uppercase tracking-tight text-white/80">Online</div>
              <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
                {["Онлайн-трансляция 2 дней", "Записи VidMK26, 3 месяца доступа", "Презентации спикеров", "Нетворкинг-чат форума", "Далее подписка 900 ₽/мес"].map((f) =>
                  <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
                )}
              </ul>
              <div className="mt-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">7 900 ₽</span>
                  <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">8 900 ₽</span>
                </div>
                <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 15 мая 2026</p>
              </div>
              <button onClick={() => setModalTicket("Online")} className="w-full block text-center border-2 border-primary text-primary font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-primary hover:text-black transition-colors mt-auto">Купить билет</button>
            </div>

            {/* STANDART */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/20 hover:-translate-y-1 transition-all">
              <div className="font-display text-3xl font-black uppercase tracking-tight">Standart</div>
              <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
                {["Офлайн-участие 2 дня", "Онлайн-трансляция", "Записи VidMK26, 1 месяц доступа", "Презентации спикеров", "Нетворкинг-чат форума"].map((f) =>
                  <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
                )}
              </ul>
              <div className="mt-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">8 900 ₽</span>
                  <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">9 900 ₽</span>
                </div>
                <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 15 мая 2026</p>
              </div>
              <button onClick={() => setModalTicket("Standart")} className="w-full block text-center bg-primary text-black font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-white transition-colors mt-auto">Купить билет</button>
            </div>

            {/* PRO */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 bg-primary text-black hover:-translate-y-1 transition-all">
              <div className="font-display text-3xl font-black uppercase tracking-tight">PRO</div>
              <ul className="flex flex-col gap-2 text-[13px] text-black">
                {["Офлайн-участие 2 дня", "Записи VidMK26 и VidMK25, 3 месяца доступа", "Приоритетный доступ в зал инвестиций", "Зал менторов с консультациями от спикеров", "Ротация вашей визитки на экранах", "Preparty"].map((f) =>
                  <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:font-bold">{f}</li>
                )}
              </ul>
              <div className="mt-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">16 900 ₽</span>
                  <span className="text-sm font-bold opacity-40 line-through whitespace-nowrap">18 900 ₽</span>
                </div>
                <p className="text-[11px] opacity-50 uppercase tracking-wider mt-1">до 15 мая 2026</p>
              </div>
              <button onClick={() => setModalTicket("PRO")} className="w-full block text-center bg-black text-primary font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-[#1a1a1a] transition-colors mt-auto">Купить билет</button>
            </div>

            {/* VIP */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#1a0a2e] border-2 border-[#7c3aed] hover:-translate-y-1 transition-all relative">
              <div className="absolute -top-3 right-6 bg-[#7c3aed] text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">VIP</div>
              <div className="font-display text-3xl font-black uppercase tracking-tight text-[#c4b5fd]">VIP</div>
              <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
                {["Приоритетный доступ ко ВСЕМ залам 2 дня", "Записи всех лекций, 6 месяцев доступа", "Preparty + AfterParty", "Доступ в спикерскую", "Клуб продакшнов — 3 месяца", "Горячие обеды оба дня", "Такси бизнес-класса 2 дня", "Личный менеджер 24/7"].map((f) =>
                  <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-[#c4b5fd] before:font-bold">{f}</li>
                )}
              </ul>
              <div className="mt-2">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight text-[#c4b5fd] whitespace-nowrap leading-none">59 900 ₽</span>
                  <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">64 900 ₽</span>
                </div>
                <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 15 мая 2026</p>
              </div>
              <button onClick={() => setModalTicket("VIP")} className="w-full block text-center bg-[#7c3aed] text-white font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-[#6d28d9] transition-colors mt-auto">Купить билет</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── КАК КУПИТЬ ДЕШЕВЛЕ ───────────────────────────────────────────────── */}
      <section className="py-16 bg-black border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h3 className="font-display text-2xl uppercase font-black tracking-tight mb-8 text-center">
            Как купить <span className="text-primary">дешевле</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { emoji: "👥", title: "Корпоративно", desc: "От 4 билетов — скидка 15% на весь заказ. Напишите нам для оформления." },
              { emoji: "⚡", title: "Раньше всех", desc: "Early Bird билеты по минимальной цене. Следите за анонсами в Telegram." },
              { emoji: "🔗", title: "Реферальная программа", desc: "Приведи друга — получи скидку 5% на свой следующий билет." },
              { emoji: "🎓", title: "Студентам", desc: "Специальная цена для студентов киношкол и медиаспециальностей." },
            ].map((item) => (
              <div key={item.title} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 hover:border-primary/30 transition-colors">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h4 className="font-display text-sm uppercase font-bold tracking-tight mb-2">{item.title}</h4>
                <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:opacity-70 transition-opacity">
              <Send className="w-4 h-4" />Написать Диане — @VidMK_support
            </a>
          </div>
        </div>
      </section>

      {/* ── РЕКЛАМА / ИНТЕГРАЦИИ ПАРТНЁРА ────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Партнёрство
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
            Рекламные <span className="text-primary">интеграции</span>.
          </h2>
          <p className="text-base text-white/55 leading-relaxed mb-12 max-w-[600px]">
            3000+ специалистов индустрии. Выберите формат присутствия и заявите о себе на главном форуме года.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PARTNER_PACKAGES.map((pkg) => (
              <div key={pkg.title} className={`rounded-3xl p-8 flex flex-col gap-6 border-2 relative ${pkg.badge ? "bg-primary text-black border-primary" : "bg-[#0a0a0a] border-white/15"}`}>
                {pkg.badge && (
                  <div className="absolute -top-3 right-8 bg-black text-primary px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">{pkg.badge}</div>
                )}
                <div>
                  <div className={`font-display text-4xl font-black tracking-tight leading-none mb-1 ${pkg.badge ? "text-black" : "text-primary"}`}>{pkg.price}</div>
                  <div className={`text-sm font-bold uppercase tracking-wider ${pkg.badge ? "text-black/70" : "text-white/50"}`}>{pkg.title}</div>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {pkg.features.map((f) => (
                    <li key={f} className={`flex items-start gap-3 text-sm ${pkg.badge ? "text-black" : "text-white/70"}`}>
                      <span className={`font-bold mt-0.5 shrink-0 ${pkg.badge ? "text-black" : "text-primary"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://t.me/VidMK_support"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center font-bold text-sm py-4 rounded-full tracking-wider uppercase transition-colors mt-auto block ${pkg.badge ? "bg-black text-primary hover:bg-[#1a1a1a]" : "bg-primary text-black hover:bg-white"}`}
                >
                  Обсудить интеграцию
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-6 items-center justify-center">
            <a href="mailto:info@vidmk.ru" className="inline-flex items-center gap-2 text-white/50 hover:text-primary transition-colors text-sm">
              <Mail className="w-4 h-4" />info@vidmk.ru
            </a>
            <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/50 hover:text-primary transition-colors text-sm">
              <Send className="w-4 h-4" />@VidMK_support
            </a>
          </div>
        </div>
      </section>

      {/* ── СОТРУДНИЧЕСТВО ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="rounded-3xl bg-gradient-to-r from-[#1a1a1a] to-[#0d0d0d] border border-white/10 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 md:p-12">
                <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                  <span className="w-8 h-px bg-primary" />Сотрудничество
                </span>
                <h2 className="font-display text-[clamp(24px,3vw,44px)] font-black uppercase tracking-tight mb-4">
                  Хотите стать<br /><span className="text-primary">партнёром форума?</span>
                </h2>
                <p className="text-sm text-white/60 leading-relaxed mb-8">
                  Мы открыты к нестандартным форматам. Медиапартнёрство, бартер, совместные активности — давайте обсудим.
                </p>
                <div className="flex flex-col gap-4">
                  <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-primary text-black px-6 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase hover:bg-white transition-colors w-fit">
                    <Send className="w-4 h-4" />Написать в Telegram
                  </a>
                  <a href="mailto:info@vidmk.ru"
                    className="inline-flex items-center gap-3 border border-white/20 text-white/70 px-6 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase hover:border-primary hover:text-primary transition-colors w-fit">
                    <Mail className="w-4 h-4" />info@vidmk.ru
                  </a>
                </div>
              </div>
              <div className="relative h-56 lg:h-auto">
                <img
                  src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/4bde5a60a_VidMK25_1_VZG_3821.jpg"
                  alt="Сотрудничество"
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0d0d0d]/60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── СЛОВО ОРГАНИЗАТОРА ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-8">
              <span className="w-8 h-px bg-primary" />Слово организатора<span className="w-8 h-px bg-primary" />
            </span>
            <blockquote className="font-display text-[clamp(20px,2.5vw,32px)] font-black leading-[1.2] tracking-tight mb-8">
              «{ORGANIZER_QUOTE}»
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-xl">🎬</span>
              </div>
              <div className="text-left">
                <div className="font-display text-sm uppercase font-bold">Команда VidMK</div>
                <div className="text-xs text-white/40">Организаторы форума</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ЭКОСИСТЕМА VIDMK ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />VidMK — это экосистема
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-4">
            Больше, чем <span className="text-primary">один форум</span>.
          </h2>
          <p className="text-base text-white/55 leading-relaxed mb-12 max-w-[600px]">
            VidMK — это постоянно живая среда для профессионалов индустрии. Форум — лишь вершина айсберга.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ECOSYSTEM.map((item) => (
              <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer"
                className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/40 transition-colors group block">
                <h3 className="font-display text-base uppercase font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed mb-4">{item.desc}</p>
                <span className="text-xs text-primary font-bold uppercase tracking-wider flex items-center gap-1">
                  Подробнее <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      {faqItems.length > 0 && (
        <section className="py-20 md:py-28 bg-[#050505]">
          <div className="max-w-[1280px] mx-auto px-5 md:px-10">
            <div className="max-w-[900px]">
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Частые вопросы
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
                Вопросы <span className="text-primary">и ответы</span>.
              </h2>
            </div>
            <div className="max-w-[900px] mt-10">
              <Accordion type="single" collapsible defaultValue="item-0">
                {faqItems.map((item, i) => (
                  <AccordionItem key={item.id} value={`item-${i}`} className="border-b border-white/10">
                    <AccordionTrigger className="text-left font-text text-sm uppercase font-semibold tracking-[.08em] hover:no-underline py-4 [&[data-state=open]>svg]:text-primary">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[14px] text-white/55 leading-relaxed pb-4 pr-8">
                      {renderAnswer(item.answer)}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      )}

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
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

      {modalTicket && <TicketFormModal ticketType={modalTicket} onClose={() => setModalTicket(null)} />}
    </div>
  );
}