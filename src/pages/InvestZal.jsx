import React, { useState } from "react";
import { ArrowUpRight, Mail, Phone, Send, Zap, Users, TrendingUp, Target, Eye, Lightbulb } from "lucide-react";
import GallerySection from "../components/investzal/GallerySection";

const TOPICS = [
  {
    title: "Инвестиции в кино и видео в 2026",
    icon: TrendingUp,
    desc: "Доходность и риски разных типов активов",
    items: [
      "Какие форматы контента показывают максимальный рост",
      "Чем отличаются риски инвестиций в кино, сериалы, digital-контент и AI-production",
      "Как изменились модели монетизации видеоконтента в 2026",
      "Почему интеллектуальная собственность становится ключевым активом",
      "Как AI влияет на себестоимость и скорость производства",
      "Какие ошибки чаще всего совершают инвесторы",
      "Какие сегменты рынка будут расти в ближайшие 3–5 лет"
    ]
  },
  {
    title: "Портфельный подход для инвестора",
    icon: Target,
    desc: "Как собирать пулл проектов, чтобы снизить риски",
    items: [
      "Почему инвестиции в креативные индустрии работают по венчурной модели",
      "Как формировать инвестиционный портфель из проектов разного масштаба",
      "Какие типы проектов дают быстрый оборот капитала",
      "Как распределять риски между контентом, технологиями и инфраструктурой",
      "Почему важно инвестировать не только в проекты, но и в команды",
      "Как оценивать устойчивость и масштабируемость бизнеса",
      "Какие стратегии помогают сохранять доходность"
    ]
  },
  {
    title: "Инвестирование в регионах",
    icon: MapPin,
    desc: "Развитие студий, инфраструктуры и производств",
    items: [
      "Почему регионы становятся новой точкой роста креативной экономики",
      "Какие инфраструктурные ниши наиболее востребованы в регионах",
      "Как региональные студии конкурируют с крупными центрами",
      "Какие меры поддержки и льготы доступны инвесторам",
      "Как проекты влияют на развитие локальной экономики и туризма",
      "Почему региональный контент становится востребован у платформ",
      "Какие модели партнерства работают эффективнее"
    ]
  },
  {
    title: "Как выбрать успешный проект на питчинге",
    icon: Eye,
    desc: "На что смотреть, если ты не из индустрии",
    items: [
      "На какие ключевые показатели обращать внимание при оценке проекта",
      "Как понять потенциал проекта без опыта в киноиндустрии",
      "Какие признаки отличают сильную команду от слабой",
      "Почему идея без стратегии продвижения не работает",
      "Как анализировать сценарий с точки зрения аудитории",
      "Какие ошибки допускают авторы на питчингах",
      "Как отличить эмоциональную презентацию от жизнеспособного проекта"
    ]
  },
  {
    title: "Роботизация индустрии: AI, IT, инфраструктура",
    icon: Zap,
    desc: "Как ИИ меняет правила игры",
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
    title: "Государство как инвестор",
    icon: Lightbulb,
    desc: "Инструменты поддержки креативных индустрий",
    items: [
      "Какие возможности поддержки государство дает креативным индустриям в 2026 году",
      "Как работают государственные фонды, гранты и программы финансирования",
      "Какие проекты в кино, AI и технологиях получают поддержку сегодня",
      "Как бизнесу и инвесторам выстраивать партнерства с государством",
      "Почему государство заинтересовано в развитии креативной экономики и инфраструктуры",
      "Как совмещать частные инвестиции и государственное финансирование",
      "Какие инструменты поддержки реально помогают масштабировать проекты и запускать новые производства"
    ]
  }
];

const BENEFITS = [
  { icon: Users, text: "Доступ к лидерам ниши креативных индустрий" },
  { icon: Users, text: "Знакомства с инвесторами и продюсерами" },
  { icon: TrendingUp, text: "Разборы реальных кейсов" },
  { icon: Lightbulb, text: "Новые партнерства" },
  { icon: Target, text: "Инвестиционные возможности" },
  { icon: Eye, text: "Понимание трендов индустрии в 2026–2030" }
];

const AUDIENCES = [
  "Частные инвесторы",
  "Фонды",
  "Предприниматели",
  "AI- и IT-компании",
  "Продюсеры",
  "Владельцы студий",
  "Девелоперы инфраструктуры",
  "Представители платформ и медиа"
];

function MapPin(props) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export default function InvestZal() {
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
    setShowPartnerForm(false);
    setFormData({ name: "", phone: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-black text-white font-text">
      {/* HERO */}
      <section className="relative min-h-[70vh] flex flex-col justify-center py-20 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 w-full">
          <div className="flex flex-col gap-8 max-w-[900px]">
            <div>
              <h1 className="font-display text-[clamp(42px,6vw,88px)] leading-[1] tracking-tight uppercase font-black mb-4">
                Зал <span className="text-primary">инвестиций</span> VidMK
              </h1>
              <p className="font-display text-2xl md:text-4xl font-bold uppercase tracking-tight text-white/70">
                Инвестиции в кино, AI и креативные индустрии
              </p>
            </div>

            <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-[700px]">
              Закрытый диалог инвесторов, лидеров киноиндустрии, продюсеров, AI-компаний и частных предпринимателей о будущем креативного рынка России.
              <br /><br />
              Кейсы, тренды и проекты, которые показывают креативную экономику.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="/creators#price" className="bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
                Купить билет
              </a>
              <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="border border-primary/40 text-primary font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-primary/10 transition-colors">
                Стать спикером
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ГОСУДАРСТВО И КРЕАТИВНЫЕ ИНДУСТРИИ */}
      <section className="py-20 md:py-28 bg-[#050505] border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
            <div className="bg-gradient-to-br from-primary/15 to-transparent border border-primary/30 rounded-2xl p-10">
              <div className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">Контекст</div>
              <blockquote className="font-display text-xl md:text-2xl font-black uppercase leading-tight tracking-tight">
                "Креативные индустрии играют <span className="text-primary">огромную роль</span> в преображении среды для жизни, в создании возможностей для людей"
              </blockquote>
              <p className="text-sm text-white/50 mt-6">
                Владимир Путин о развитии креативной экономики в России
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-3">Государство и индустрия</div>
                <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-4">
                  Креативные индустрии — динамично растущий сектор экономики страны
                </h2>
              </div>
              
              <div className="space-y-4 text-base text-white/65 leading-relaxed">
                <p>
                  Государство сегодня становится одним из ключевых участников развития креативных индустрий, кино, AI и технологических проектов.
                </p>
                <p>
                  Президент России поручил правительству подготовить долгосрочную стратегию и федеральный проект по развитию креативной экономики.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* БЫСТРОРАСТУЩЕЕ НАПРАВЛЕНИЕ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 items-center">
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl p-10 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-6xl font-black text-primary mb-2">↑</div>
                <div className="text-base font-bold uppercase tracking-tight">Один из самых<br />быстрорастущих<br />секторов</div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
                Креативные <span className="text-primary">индустрии</span> — один из самых быстрорастущих направлений экономики
              </h2>
              
              <p className="text-base text-white/65 leading-relaxed">
                Форум VidMK объединяет инвесторов и лидеров индустрии, которые эффективно взаимодействуют и создают новую форму контента и технологий.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ДЛЯ КОГО */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="mb-8">
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-2">
              Для <span className="text-primary">кого</span>?
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {AUDIENCES.map((audience) => (
              <div key={audience} className="bg-black border border-primary/30 rounded-full px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary hover:bg-primary/10 transition-colors cursor-default">
                #{audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ПРОГРАММА */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-14">
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              Программа зала <span className="text-primary">инвестиций</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOPICS.map((topic, idx) => {
              const Icon = topic.icon;
              return (
                <div key={idx} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-primary/40 transition-colors">
                  <div className="flex items-start gap-4 mb-5">
                    <Icon className="w-8 h-8 text-primary flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-black uppercase tracking-tight mb-1">{topic.title}</h3>
                      <p className="text-sm text-primary font-semibold">{topic.desc}</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {topic.items.map((item, i) => (
                      <li key={i} className="text-sm text-white/60 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ГАЛЕРЕЯ */}
      <GallerySection />

      {/* ЧТО ПОЛУЧАТ */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-14">
            Что получат <span className="text-primary">участники</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div key={idx} className="bg-black border border-white/10 rounded-2xl p-8 flex flex-col items-start gap-4 hover:border-primary/40 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                  <p className="font-bold text-base leading-relaxed">{benefit.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA ПРИСОЕДИНИТЬСЯ */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <blockquote className="font-display text-[clamp(28px,4vw,52px)] leading-[1] tracking-tight uppercase font-black mb-12">
            Присоединиться к диалогу <span className="text-primary">инвесторов</span> и <span className="text-primary">лидеров индустрии</span>
          </blockquote>
          
          <p className="text-base text-white/50 max-w-[600px] mx-auto mb-10 leading-relaxed italic">
            «Креативные индустрии — это новый инвестиционный рынок, где встречаются кино, AI, технологии и инфраструктура»
          </p>

          <a href="/creators#price" className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors mb-12">
            Купить билет на VidMK26
          </a>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-10 text-center inline-block">
            <p className="text-sm text-white/50 mb-4">Хотите стать партнером зала инвестиций?</p>
            <button 
              onClick={() => setShowPartnerForm(true)}
              className="bg-primary text-black font-bold text-sm px-8 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
            >
              Стать партнером зала
            </button>
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ КУРАТОРА */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Контакты <span className="text-primary">куратора</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[900px]">
            <div className="bg-black border border-white/10 rounded-2xl p-8">
              <div className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">Куратор инвест-зала</div>
              <div className="font-display text-2xl font-black uppercase tracking-tight mb-4">Татьяна<br />Горбачева</div>
              <div className="flex flex-col gap-3">
                <a href="https://t.me/GorbachewaEvents" target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-bold hover:text-white transition-colors flex items-center gap-2">
                  <Send className="w-4 h-4" /> Telegram
                </a>
                <a href="mailto:5257272@mail.ru" className="text-primary text-sm font-bold hover:text-white transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" /> 5257272@mail.ru
                </a>
                <a href="tel:+79265257272" className="text-primary text-sm font-bold hover:text-white transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +7 926 525-72-72
                </a>
              </div>
            </div>

            <div className="bg-black border border-white/10 rounded-2xl p-8 md:col-span-2">
              <div className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">Вопросы организации</div>
              <p className="text-base text-white/70 leading-relaxed mb-6">
                По вопросам партнерства, спикерства, презентации проектов и участия в круглых столах свяжитесь с куратором.
              </p>
              <a href="https://t.me/GorbachewaEvents" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary/10 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors">
                Написать Татьяне <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black pt-14 pb-8 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/35 text-xs">
            <span>© 2026 VidMK. Все права защищены.</span>
            <span>29–30 мая 2026 · Soluxe Hotel Moscow</span>
            <a href="/politics" className="hover:text-white transition-colors">Политика конфиденциальности</a>
          </div>
        </div>
      </footer>

      {/* PARTNER FORM MODAL */}
      {showPartnerForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-[500px] bg-black border border-white/10 rounded-3xl p-8">
            <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-6">Стать партнером зала</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input
                type="tel"
                placeholder="Телефон"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
                required
              />
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPartnerForm(false)}
                  className="flex-1 border border-white/20 text-white font-bold py-3 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-black font-bold py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
                >
                  Отправить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}