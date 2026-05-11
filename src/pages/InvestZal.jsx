import React from "react";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";

const TOPICS = [
  {
    title: "Инвестиции в кино и видео в 2026",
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
    title: "Роботизация индустрии",
    desc: "AI, IT, инфраструктура",
    items: [
      "Как искусственный интеллект меняет правила игры в кино и медиа",
      "Какие AI-инструменты уже заменяют целые процессы",
      "Почему IT-инфраструктура становится стратегическим активом",
      "Как AI помогает сокращать бюджеты и ускорять производство",
      "Какие новые возможности появляются для инвесторов и студий",
      "Какие направления AI будут расти в ближайшие 3–5 лет",
      "Почему данные и ИП становятся главной ценностью"
    ]
  },
  {
    title: "Государство как инвестор",
    desc: "Инструменты поддержки и механизмы финансирования",
    items: [
      "Какие инструменты государственной поддержки доступны в 2026",
      "Как работают субсидии, гранты, налоговые льготы",
      "В каких сегментах государство выступает драйвером роста",
      "Как выстраивать партнерство с государственными структурами",
      "Какие требования предъявляются к проектам для поддержки",
      "Как сочетать частные инвестиции и государственные ресурсы",
      "Какие риски и ограничения при работе с госфинансированием"
    ]
  }
];

const FOR_WHO = [
  {
    role: "Инвесторы",
    items: [
      "Хотите понять, как работает рынок кино и видео изнутри",
      "Ищете новые направления для вложений в креативных индустриях",
      "Хотите усилить портфель проектами с культурной и социальной ценностью",
      "Хотите познакомиться с кинокомпаниями и продюсерами"
    ]
  },
  {
    role: "Продюсеры",
    items: [
      "Хотите понять, что реально интересно инвесторам",
      "Получить честную и профессиональную обратную связь",
      "Найти потенциальных партнёров",
      "Получить возможности финансирования своих проектов"
    ]
  }
];

export default function InvestZal() {
  return (
    <div className="min-h-screen bg-black text-white font-text">
      {/* HERO */}
      <section className="relative min-h-[60vh] flex flex-col justify-center py-20 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 w-full">
          <div className="flex flex-col items-center text-center gap-6 mb-8">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
              alt="VidMK26"
              className="h-12 md:h-16 w-auto" />
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-primary/40 bg-primary/5 text-sm text-primary font-semibold">
              29–30 мая 2026 · Soluxe Hotel Moscow
            </div>
          </div>

          <h1 className="font-display text-[clamp(36px,5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-6 max-w-4xl mx-auto">
            Зал <span className="text-primary">инвестиций</span>
          </h1>
          
          <p className="text-lg text-white/60 max-w-[700px] mx-auto leading-relaxed mb-10">
            Платформа для диалога между инвесторами и создателями контента. Живые кейсы, анализ сделок и стратегии входа в креативные индустрии.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a href="/creators#price" className="bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              Купить билет
            </a>
            <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="border border-primary/40 text-primary font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-primary/10 transition-colors">
              Связаться с организатором
            </a>
          </div>
        </div>
      </section>

      {/* ЦЕЛЬ И ФОРМАТ */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
                О <span className="text-primary">зале</span> инвестиций
              </h2>
              <div className="space-y-6 text-base text-white/65 leading-relaxed">
                <p>
                  Зал инвестиций — это площадка для инвесторов и представителей креативной индустрии, где обсуждаются возможности вложений в кино, продюсерские компании, IT-решения и инфраструктурные проекты.
                </p>
                <p>
                  <strong className="text-white">Цель:</strong> создать открытую платформу для диалога между инвесторами и создателями контента, дать реальное понимание возможностей и рисков обеих сторон.
                </p>
                <p>
                  В программе — живые кейсы, анализ неудачных сделок, стратегии входа в креативные индустрии и прямые диалоги с продюсерами и авторами проектов.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl p-8">
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-6 text-primary">Формат</h3>
              <ul className="space-y-4">
                {[
                  "Панельные дискуссии с инвесторами и продюсерами",
                  "Разборы реальных инвестиционных кейсов",
                  "Мастер-классы по оценке проектов",
                  "Питчинги и презентации проектов",
                  "Круглые столы по стратегическим темам",
                  "Нетворкинг и прямые встречи"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ТЕМЫ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[900px] mb-14">
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
              Темы зала <span className="text-primary">инвестиций</span>
            </h2>
            <p className="text-base text-white/50">Программа охватывает ключевые направления инвестирования в креативные индустрии</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOPICS.map((topic, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-7 hover:border-primary/40 transition-colors">
                <div className="mb-5">
                  <h3 className="font-display text-lg font-black uppercase tracking-tight mb-2">{topic.title}</h3>
                  <p className="text-sm text-primary font-semibold">{topic.desc}</p>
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
            ))}
          </div>
        </div>
      </section>

      {/* ДЛЯ КОГО */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-14">
            Для <span className="text-primary">кого</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FOR_WHO.map((section, idx) => (
              <div key={idx} className="bg-black border border-white/10 rounded-2xl p-8">
                <h3 className="font-display text-2xl font-black uppercase tracking-tight text-primary mb-6">
                  {section.role}
                </h3>
                <ul className="space-y-4">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base text-white/70">
                      <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
            Хотите <span className="text-primary">участвовать</span>?
          </h2>
          <p className="text-base text-white/50 max-w-[600px] mb-12">
            Если вы хотите участвовать в круглых столах, презентовать проект или стать спикером, напишите Анне Соколовой или позвоните.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[900px]">
            <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="group bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-primary/40 transition-colors flex flex-col gap-4">
              <Send className="w-8 h-8 text-primary" />
              <div>
                <div className="font-bold text-white mb-1">Написать в Telegram</div>
                <div className="text-sm text-white/40">@annya_yana</div>
              </div>
              <div className="text-primary text-sm font-bold group-hover:gap-2 flex items-center gap-1 transition-all mt-auto">
                Написать <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a href="tel:+79226777878" className="group bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-primary/40 transition-colors flex flex-col gap-4">
              <Phone className="w-8 h-8 text-primary" />
              <div>
                <div className="font-bold text-white mb-1">Позвонить</div>
                <div className="text-sm text-white/40">+7 922 677-78-78</div>
              </div>
              <div className="text-primary text-sm font-bold group-hover:gap-2 flex items-center gap-1 transition-all mt-auto">
                Позвонить <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a href="mailto:info@vidmk.ru" className="group bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-primary/40 transition-colors flex flex-col gap-4">
              <Mail className="w-8 h-8 text-primary" />
              <div>
                <div className="font-bold text-white mb-1">Написать email</div>
                <div className="text-sm text-white/40">info@vidmk.ru</div>
              </div>
              <div className="text-primary text-sm font-bold group-hover:gap-2 flex items-center gap-1 transition-all mt-auto">
                Написать <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </div>

          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">Куратор инвест-зала</div>
                <div className="font-display text-2xl font-black uppercase tracking-tight mb-2">Татьяна Горбачева</div>
                <p className="text-sm text-white/50 mb-4">Организатор и куратор инвестиционных программ VidMK</p>
                <div className="flex flex-col gap-2">
                  <a href="https://t.me/GorbachewaEvents" target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-bold hover:text-white transition-colors">
                    Telegram
                  </a>
                  <a href="mailto:5257272@mail.ru" className="text-primary text-sm font-bold hover:text-white transition-colors">
                    5257272@mail.ru
                  </a>
                  <a href="tel:+79265257272" className="text-primary text-sm font-bold hover:text-white transition-colors">
                    +7 926 525-72-72
                  </a>
                </div>
              </div>
              
              <div>
                <div className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">Стать партнером</div>
                <p className="text-sm text-white/50 mb-4">
                  Заинтересованы в партнерстве или спонсорстве зала инвестиций?
                </p>
                <a href="https://t.me/GorbachewaEvents" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
                  Связаться <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <h2 className="font-display text-[clamp(36px,5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-6">
            VidMK26<br /><span className="text-primary">29–30 мая</span>
          </h2>
          <p className="text-base text-white/50 max-w-[600px] mx-auto mb-10">
            Зал инвестиций — одна из ключевых площадок форума. Присоединяйтесь к диалогу между инвесторами и креативной индустрией.
          </p>
          <a href="/creators#price" className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
            Купить билет на форум
          </a>
        </div>
      </section>
    </div>
  );
}