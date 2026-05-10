import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/98ba16043_VZG_3198.jpg";

const META = [
  { lbl: "Посетители", val: "3 000+" },
  { lbl: "Спикеры", val: "200+" },
  { lbl: "Блогеры", val: "400+" },
  { lbl: "Онлайн-зрители", val: "5 000+" },
  { lbl: "Залов", val: "8" },
  { lbl: "Дней", val: "2" },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header id="top" className="relative flex flex-col overflow-hidden pt-[90px] pb-0">
      {/* Glows */}
      <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,204,36,0.35),transparent_60%)] blur-[40px] z-0" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,204,36,0.2),transparent_60%)] blur-[40px] z-0" />
      {/* Grid */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
      }} />

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-8 items-start">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white backdrop-blur-md bg-white/5">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_hsl(47,100%,57%)]" style={{ animation: "pulse-dot 2s infinite" }} />
            29–30 мая 2026 · Soluxe Hotel Moscow
          </span>

          <h1 className="font-display text-[clamp(28px,4vw,58px)] leading-[1.05] tracking-tight mt-7 mb-7 uppercase font-black">
            Ваш бренд<br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px hsl(47,100%,57%)" }}>в главном</span><br />
            <span className="text-primary">видео-событии</span><br />
            года <span className="text-primary">/</span> <span className="text-primary">2026</span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed text-white/55 max-w-[560px] mb-10">
            VidMK26 — форум, где <b className="text-white font-semibold">3000+ создателей видео</b> и <b className="text-white font-semibold">400+ блогеров с совокупным охватом 500M</b> встречаются с брендами. Два дня, чтобы начать масштабировать бизнес через видео.
          </p>

          <div className="flex gap-3.5 flex-wrap items-center">
            <button onClick={() => scrollTo("price")} className="inline-flex items-center gap-3 bg-primary text-black font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:bg-white hover:-translate-y-0.5 transition-all">
              Купить билет <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo("solutions")} className="inline-flex items-center px-8 py-[18px] rounded-full font-bold text-[15px] tracking-wider uppercase text-white border border-white/20 hover:border-primary hover:text-primary transition-all">
              Что даст форум бренду
            </button>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[3/4] rounded-[28px] overflow-hidden bg-secondary border border-white/20 max-h-[700px] self-start"
        >
          <img src={HERO_IMG} alt="Участники форума VidMK" className="absolute inset-0 w-full h-full object-cover object-[center_15%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
          <div className="absolute z-10 top-6 left-6 bg-primary text-black px-5 py-3.5 rounded-2xl font-extrabold text-[13px] -rotate-[4deg]">
            +500M охватов на площадке
          </div>
          <div className="absolute z-10 bottom-6 right-6 bg-primary text-black px-5 py-3.5 rounded-2xl font-extrabold text-[13px] rotate-[3deg] max-w-[220px]">
            B2B-зона
            <small className="block font-medium text-[11px] opacity-75 mt-1">встречи с инфлюенсерами 1-на-1</small>
          </div>
        </motion.div>
      </div>

      {/* Stats row — full width, below both columns */}
      <div className="relative z-10 w-full mt-4 pb-8">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-5 py-5 border-t border-white/10">
            {META.map((m) => (
              <div key={m.lbl} className="flex flex-col gap-1">
                <span className="text-[11px] tracking-widest uppercase text-white/35 truncate">{m.lbl}</span>
                <span className="font-display text-2xl md:text-4xl text-white font-black whitespace-nowrap">{m.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
        {/* FOOTER */}
        <footer className="bg-black pt-14 pb-8 border-t border-white/10 relative z-10">
          <div className="max-w-[1280px] mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1.5fr_1.5fr] gap-10">

              {/* Logo + description + nav links */}
              <div>
                <img
                  src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
                  alt="VidMK26"
                  className="h-8 w-auto mb-4" />
                <p className="text-sm text-white/55 mb-6 leading-relaxed">
                  Ежегодный форум создателей кино и видео. Главная площадка для продюсеров, режиссеров, монтажеров и AI-креаторов.
                </p>
                <div className="flex flex-col gap-0.5">
                  <a href="/creators#features" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Что есть на форуме</a>
                  <a href="/creators#price" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Билеты</a>
                  <a href="/creators#speakers" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Спикеры</a>
                  <a href="https://rasp.vidmk.ru" target="_blank" rel="noopener noreferrer" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Программа</a>
                  <a href="/creators#faq" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">FAQ</a>
                </div>
              </div>

              {/* Страницы */}
              <div>
                <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Страницы</h5>
                <a href="/creators" className="block text-sm font-bold text-white/70 py-1.5 hover:text-primary transition-colors">VidMK26 для креаторов</a>
                <a href="/" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">VidMK26 для бизнеса</a>
                <a href="https://rasp.vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Программа VidMK26</a>
                <a href="https://vidmk.ru/investzal" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Зал инвесторов VidMK26</a>
                <a href="https://vidmk.ru/pitching" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Питчинг VidMK26</a>
                <a href="https://t.me/vidmk_promo_bot" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Дискаунт приложение</a>
                <a href="http://partner.vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Партнёрская программа</a>
              </div>

              {/* Экосистема */}
              <div>
                <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Экосистема VidMK</h5>
                <a href="https://platform.vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Образовательная платформа</a>
                <a href="https://hov.pro" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Клуб продакшенов HoV</a>
                <a href="https://skillout.pro" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">SKILLOUT хакатон</a>
                <a href="https://hub.skillout.pro" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Хаб AI креаторов</a>
                <a href="https://vidmk.ru/reset" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Вечеринки RESET</a>
                <a href="https://t.me/+VKvlGzSqlHowZWI6" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Чат RESET</a>
              </div>

              {/* Контакты */}
              <div>
                <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Контакты</h5>
                <a href="tel:+79226777878" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">+7 922 677-78-78</a>
                <a href="mailto:info@vidmk.ru" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">info@vidmk.ru</a>
                <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Анна — партнёры</a>
                <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Диана — поддержка</a>
              </div>

            </div>
            <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between text-white/35 text-xs gap-3">
              <span>© 2026 VidMK. Все права защищены.</span>
              <span>Форум проводится в Soluxe Hotel Moscow, 29–30 мая 2026</span>
            </div>
          </div>
        </footer>
    </header>
  );
}