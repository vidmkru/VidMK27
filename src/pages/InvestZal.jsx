import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, Send, TrendingUp, BarChart2, Globe, Users, Award, Lightbulb, Target, Cpu, Building2, BookOpen, Handshake, Briefcase } from "lucide-react";
import GallerySection from "../components/investzal/GallerySection";

const TOPICS = [
  {
    icon: TrendingUp,
    title: "Инвестиции в кино и видео в 2026",
    desc: "Доходность и риски разных типов активов",
    items: [
      "Какие форматы контента показывают максимальный рост и возврат инвестиций",
      "Чем отличаются риски инвестиций в кино, сериалы, digital-контент и AI-production",
      "Как изменились модели монетизации видеоконтента в 2026 году",
      "Почему интеллектуальная собственность становится ключевым активом индустрии",
      "Как AI влияет на себестоимость и скорость производства контента",
      "Какие ошибки чаще всего совершают инвесторы при входе в креативные проекты",
      "Какие сегменты рынка видео и медиа будут расти в ближайшие 3–5 лет"
    ]
  },
  {
    icon: BarChart2,
    title: "Портфельный подход для инвестора",
    desc: "Как собирать пул проектов, чтобы снизить риски",
    items: [
      "Почему инвестиции в креативные индустрии работают по венчурной модели",
      "Как формировать инвестиционный портфель из проектов разного масштаба",
      "Какие типы проектов дают быстрый оборот капитала, а какие — долгосрочную ценность",
      "Как распределять риски между контентом, технологиями и инфраструктурой",
      "Почему важно инвестировать не только в проекты, но и в команды",
      "Как оценивать устойчивость и масштабируемость креативного бизнеса",
      "Какие стратегии помогают инвестору сохранять доходность в быстро меняющемся рынке"
    ]
  },
  {
    icon: Globe,
    title: "Инвестирование в регионах",
    desc: "Развитие студий, инфраструктуры и производств",
    items: [
      "Почему регионы становятся новой точкой роста креативной экономики России",
      "Какие инфраструктурные ниши сегодня наиболее востребованы в регионах",
      "Как региональные студии и продакшены конкурируют с крупными центрами",
      "Какие меры поддержки и льготы доступны инвесторам в регионах",
      "Как кино- и медиапроекты влияют на развитие локальной экономики и туризма",
      "Почему региональный контент становится востребован у платформ и аудитории",
      "Какие модели партнерства работают эффективнее"
    ]
  },
  {
    icon: Target,
    title: "Как выбрать успешный проект на питчинге",
    desc: "На что смотреть, если ты не из индустрии",
    items: [
      "На какие ключевые показатели обращать внимание при оценке проекта",
      "Как понять потенциал проекта без опыта в киноиндустрии",
      "Какие признаки отличают сильную команду от слабой",
      "Почему идея без стратегии продвижения не работает",
      "Как анализировать сценарий с точки зрения аудитории и коммерческого потенциала",
      "Какие ошибки чаще всего допускают авторы на питчингах",
      "Как отличить эмоциональную презентацию от жизнеспособного проекта"
    ]
  },
  {
    icon: Cpu,
    title: "Роботизация индустрии: AI, IT, инфраструктура",
    desc: "Технологии как новый стратегический актив",
    items: [
      "Как искусственный интеллект меняет правила игры в кино, медиа и креативных индустриях",
      "Какие AI-инструменты уже используются в производстве контента и заменяют целые процессы",
      "Почему IT-инфраструктура становится новым стратегическим активом рынка",
      "Как AI помогает сокращать бюджеты, ускорять производство и тестировать идеи быстрее",
      "Какие новые возможности появляются для инвесторов, студий и продакшен-команд",
      "Какие направления AI и автоматизации будут расти в ближайшие 3–5 лет",
      "Почему данные, технологии и интеллектуальная собственность становятся главной ценностью новой индустрии"
    ]
  },
  {
    icon: Building2,
    title: "Государство как инвестор",
    desc: "Инструменты поддержки и механизмы финансирования",
    items: [
      "Какие возможности поддержки государство даёт креативным индустриям в 2026 году",
      "Как работают государственные фонды, гранты и программы финансирования",
      "Какие проекты в кино, AI и технологиях получают поддержку сегодня",
      "Как бизнесу и инвесторам выстраивать партнерства с государством",
      "Почему государство заинтересовано в развитии креативной экономики и инфраструктуры",
      "Как совмещать частные инвестиции и государственное финансирование",
      "Какие инструменты поддержки реально помогают масштабировать проекты и запускать новые производства"
    ]
  }
];

const FOR_WHO = [
  "частные инвесторы", "фонды", "государственные фонды",
  "AI- и IT-компании", "продюсеры", "владельцы студий",
  "девелоперы инфраструктуры", "онлайн кинотеатры"
];

const BENEFITS = [
  { icon: Users, text: "Доступ к лидерам ниши креативных индустрий" },
  { icon: Handshake, text: "Знакомства с инвесторами и продюсерами" },
  { icon: BookOpen, text: "Разборы реальных кейсов" },
  { icon: Briefcase, text: "Новые партнерства" },
  { icon: TrendingUp, text: "Инвестиционные возможности" },
  { icon: Lightbulb, text: "Понимание трендов индустрии в 2026–2030" },
];

function PartnerModal({ onClose }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-[#0a0a0a] border border-primary/30 rounded-2xl w-full max-w-md p-8 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {!sent ? (
          <>
            <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-2">Стать партнером</h3>
            <p className="text-sm text-white/50 mb-6">Оставьте контакты — куратор свяжется с вами</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text" placeholder="Имя" required
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50"
              />
              <input
                type="tel" placeholder="Телефон" required
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50"
              />
              <input
                type="email" placeholder="Email" required
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50"
              />
              <button type="submit" className="bg-primary text-black font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors mt-2">
                Отправить заявку
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-2">Заявка принята!</h3>
            <p className="text-sm text-white/50">Куратор зала свяжется с вами в ближайшее время.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function InvestZal() {
  const [showModal, setShowModal] = useState(false);
  const [expandedTopics, setExpandedTopics] = useState([]);
  const [expandedRow, setExpandedRow] = useState(-1);

  const handleTopicToggle = (idx) => {
    const row = Math.floor(idx / 2);
    const isExpanded = expandedTopics.includes(idx);

    // На мобильном (1 колонка): всегда только один открытый
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      setExpandedTopics(isExpanded ? [] : [idx]);
      setExpandedRow(isExpanded ? -1 : row);
    } else {
      // На десктопе: если другой ряд, закрываем все
      if (expandedRow !== row && expandedRow !== -1) {
        setExpandedTopics(isExpanded ? [] : [idx]);
        setExpandedRow(isExpanded ? -1 : row);
      } else {
        // Одна строка - добавляем/удаляем без закрытия других
        if (isExpanded) {
          setExpandedTopics(expandedTopics.filter(t => t !== idx));
          if (expandedTopics.length === 1) setExpandedRow(-1);
        } else {
          setExpandedTopics([...expandedTopics, idx]);
          setExpandedRow(row);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-text">

      {/* HERO */}
      <section className="relative min-h-[70vh] flex flex-col justify-center py-24 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b9c847dee_VZG_4670_resized.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }} />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
        <div className="absolute w-[700px] h-[700px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 w-full">
          <div className="flex flex-col items-center text-center gap-6 mb-10 pt-8">
            <a href="/creators">
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
                alt="VidMK26"
                className="h-12 md:h-16 w-auto" />
            </a>
            <div className="flex flex-wrap gap-3 justify-center">
              {["29–30 мая 2026", "Москва", "Soluxe Hotel Moscow"].map(t => (
                <div key={t} className="px-5 py-2 rounded-full border border-white/20 bg-white/5 text-sm text-white/80 font-semibold">{t}</div>
              ))}
            </div>
          </div>

          <h1 className="font-display text-[clamp(32px,5.5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-4 text-center">
            Зал инвестиций <span className="text-primary">VidMK</span>
          </h1>
          <p className="font-display text-[clamp(16px,2vw,26px)] text-white/60 text-center mb-6 font-bold uppercase tracking-tight">
            Инвестиции в кино, AI и креативные индустрии
          </p>
          <p className="text-base text-white/50 max-w-[700px] mx-auto text-center leading-relaxed mb-12">
            Закрытый диалог инвесторов, лидеров киноиндустрии, продюсеров, AI-компаний и частных предпринимателей о будущем креативного рынка России. Кейсы, тренды и проекты, которые показывают креативную экономику.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a href="/creators#price" className="bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors flex items-center gap-2">
              Купить билет <ArrowUpRight className="w-4 h-4" />
            </a>
            <button onClick={() => setShowModal(true)} className="border border-primary/40 text-primary font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-primary/10 transition-colors">
              Стать партнером зала
            </button>
          </div>
        </div>
      </section>

      {/* ДЛЯ КОГО — хештеги */}
      <section className="py-16 md:py-24 bg-black">
       <div className="max-w-[1280px] mx-auto px-5 md:px-10">
         <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-10">
           Для <span className="text-primary">кого</span>?
         </h2>
         <div className="border border-white/10 rounded-2xl p-8 bg-[#0a0a0a]">
           <div className="flex flex-wrap gap-3">
             {FOR_WHO.map((tag) => (
               <span key={tag} className="px-5 py-2.5 rounded-full border border-primary/40 bg-primary/5 text-sm text-primary font-bold tracking-wide hover:bg-primary hover:text-black transition-colors cursor-default">
                 #{tag}
               </span>
             ))}
           </div>
         </div>
       </div>
      </section>

      {/* ГОСУДАРСТВО И ИНДУСТРИЯ */}
      <section className="py-16 md:py-24 bg-black">
       <div className="max-w-[1280px] mx-auto px-5 md:px-10">
         <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
           <span className="w-8 h-px bg-primary" />Почему сейчас
         </span>
         <h2 className="font-display text-[clamp(24px,3vw,42px)] leading-[1.1] tracking-tight uppercase font-black mb-6 max-w-[700px]">
           Креативные индустрии —<br /><span className="text-primary">динамично растущий</span><br />сектор экономики
         </h2>
         <div className="space-y-4 text-base text-white/65 leading-relaxed max-w-[700px]">
           <p>
             Государство сегодня становится одним из ключевых участников развития креативных индустрий, кино, AI и технологических проектов.
           </p>
           <p>
             Президент России поручил правительству подготовить долгосрочную стратегию и федеральный проект по развитию креативной экономики.
           </p>
           <p>
             Форум VidMK объединяет инвесторов и лидеров индустрии, которые эффективно взаимодействуют и создают новую форму контента и технологий.
           </p>
         </div>
       </div>
      </section>

      {/* ПРОГРАММА */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-14">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Программа
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              Темы зала <span className="text-primary">инвестиций</span>
            </h2>
            <p className="text-base text-white/50">Программа охватывает ключевые направления инвестирования в креативные индустрии</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOPICS.map((topic, idx) => {
              const Icon = topic.icon;
              const isExpanded = expandedTopics.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => handleTopicToggle(idx)}
                  className="bg-black border border-white/10 rounded-2xl p-7 hover:border-primary/40 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-base font-black uppercase tracking-tight leading-tight mb-1">{topic.title}</h3>
                      <p className="text-xs text-primary font-semibold">{topic.desc}</p>
                    </div>
                    <svg className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                  {isExpanded && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-2.5 pl-14 overflow-hidden"
                    >
                      {topic.items.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: i * 0.05 }}
                          className="text-sm text-white/60 flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ГАЛЕРЕЯ */}
      <GallerySection />

      {/* ОНЛАЙН КИНОТЕАТРЫ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-14">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Партнеры
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              Онлайн <span className="text-primary">кинотеатры</span>
            </h2>
            <p className="text-base text-white/50">Платформы, которые инвестируют в развитие российского кино и видеоконтента</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[
              { name: "Кинопоиск", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/kinopoisk.png" },
              { name: "Яндекс.Кино", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/yandex_kino.png" },
              { name: "ivi", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ivi.png" },
              { name: "Okko", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/okko.png" },
              { name: "PREMIER", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/premier.png" },
              { name: "Wink", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/wink.png" },
              { name: "МегаФон ТВ", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/megafon.png" },
              { name: "Rutube", logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/rutube.png" }
            ].map((cinema) => (
              <div
                key={cinema.name}
                className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 flex items-center justify-center h-40 hover:border-primary/40 transition-colors"
              >
                <img
                  src={cinema.logo}
                  alt={cinema.name}
                  className="w-full h-full object-contain p-4"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div className="text-sm font-bold text-white/70 text-center hidden">{cinema.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ЧТО ПОЛУЧАТ УЧАСТНИКИ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-14">
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
              Что получат <span className="text-primary">участники</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 flex items-start gap-4 hover:border-primary/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-base text-white/80 font-medium leading-snug">{b.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA - ПРИСОЕДИНИТЬСЯ */}
      <section className="py-20 md:py-28 bg-[#050505] relative overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <p className="font-display text-[clamp(18px,2.5vw,32px)] font-black uppercase tracking-tight text-white/40 mb-4 max-w-[800px] mx-auto">
            «Креативные индустрии — это новый инвестиционный рынок, где встречаются кино, AI, технологии и инфраструктура»
          </p>
          <h2 className="font-display text-[clamp(28px,4vw,62px)] leading-[1] tracking-tight uppercase font-black mb-6">
            Присоединиться к диалогу инвесторов<br />и лидеров <span className="text-primary">индустрии</span>
          </h2>
          <p className="text-base text-white/50 max-w-[500px] mx-auto mb-10">
            Зал инвестиций — закрытый диалог на главной площадке кино и видео России.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a href="/creators#price" className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              Купить билет на событие <ArrowUpRight className="w-4 h-4" />
            </a>
            <button onClick={() => setShowModal(true)} className="border border-white/20 text-white font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
              Стать партнером зала
            </button>
          </div>
        </div>
      </section>

      {/* КУРАТОР */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Куратор инвест-зала
              </span>
              <h3 className="font-display text-3xl font-black uppercase tracking-tight mb-3">Татьяна Горбачева</h3>
              <p className="text-base text-white/55 mb-6 leading-relaxed">
                Организатор и куратор инвестиционных программ VidMK. Отвечает за программу зала, подбор спикеров и партнёрства.
              </p>
              <div className="flex flex-col gap-3">
                <a href="https://t.me/GorbachewaEvents" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
                  <Send className="w-4 h-4" /> @GorbachewaEvents
                </a>
                <a href="tel:+79265257272" className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
                  <Phone className="w-4 h-4" /> +7 926 525-72-72
                </a>
                <a href="mailto:5257272@mail.ru" className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
                  <Mail className="w-4 h-4" /> 5257272@mail.ru
                </a>
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Об организаторе
              </span>
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-3">VidMK26</h3>
              <p className="text-base text-white/55 mb-4 leading-relaxed">
                Ключевая площадка и ежегодный форум создателей кино и видео. Каждый год форум объединяет больше 3000 специалистов: режиссеров, продюсеров, сценаристов, операторов и контент-мейкеров.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="/creators" className="text-sm font-bold text-primary hover:text-white transition-colors">→ Страница для креаторов</a>
                <a href="/biz" className="text-sm font-bold text-white/50 hover:text-primary transition-colors">→ Страница для бизнеса</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black pt-10 pb-8 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <a href="/creators">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
              alt="VidMK26"
              className="h-7 w-auto" />
          </a>
          <div className="flex flex-wrap gap-6 text-sm text-white/40">
            <a href="/creators#price" className="hover:text-primary transition-colors">Билеты</a>
            <a href="/investzal" className="text-primary">Зал инвестиций</a>
            <a href="https://vidmk.ru/pitching" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Питчинг</a>
            <a href="/politics" className="hover:text-primary transition-colors">Конфиденциальность</a>
          </div>
          <span className="text-white/25 text-xs">© 2026 VidMK. Все права защищены.</span>
        </div>
      </footer>

      {showModal && <PartnerModal onClose={() => setShowModal(false)} />}
    </div>
  );
}