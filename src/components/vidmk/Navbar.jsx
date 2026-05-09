import React, { useState, useEffect } from "react";
import { X, Menu, ExternalLink, Send, HeadphonesIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  ["pains", "Для кого"],
  ["pains2", "Вызовы"],
  ["program", "Что будет"],
  ["partners", "Участники"],
  ["networking", "Тренды"],
  ["invest", "Инвестзал"],
  ["speakers", "Спикеры"],
  ["price", "Цена"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10 ${
        scrolled
          ? "bg-black/70 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-white/5 backdrop-blur-xl"
      }`}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <div className="flex items-center gap-5">
            <button onClick={() => scrollTo("top")} className="font-display text-[22px] font-black tracking-tight text-white">
              VidMK<span className="text-primary">26</span>
            </button>
            <a
              href="https://vidmk.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-white/40 hover:text-primary transition-colors border border-white/15 hover:border-primary/50 rounded-full px-3 py-1.5 tracking-wider uppercase font-semibold"
            >
              vidmk.ru <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6 text-sm text-white/55 font-medium">
            {NAV_LINKS.map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-primary transition-colors">{label}</button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Telegram */}
            <a
              href="https://t.me/vidmkru"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-primary hover:text-black text-white/70 transition-colors"
              title="Канал в Telegram"
            >
              <Send className="w-3.5 h-3.5" />
            </a>
            {/* Support */}
            <a
              href="https://t.me/vidmkru"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 text-[12px] text-white/50 hover:text-primary transition-colors border border-white/15 hover:border-primary/50 rounded-full px-3.5 py-2 font-semibold tracking-wide"
              title="Поддержка"
            >
              <HeadphonesIcon className="w-3.5 h-3.5" /> Поддержка
            </a>
            <button
              onClick={() => scrollTo("price")}
              className="bg-primary text-black font-bold text-[13px] px-5 py-2.5 rounded-full tracking-wider uppercase hover:bg-white transition-colors"
            >
              Купить билет
            </button>
            {/* Hamburger — mobile only */}
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Меню"
            >
              {menuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[72px] left-0 right-0 z-40 lg:hidden bg-black/80 backdrop-blur-2xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          >
            <div className="max-w-[1280px] mx-auto px-5 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left text-base text-white/70 font-medium py-3 px-3 rounded-xl hover:bg-white/10 hover:text-primary transition-colors"
                >
                  {label}
                </button>
              ))}
              <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
                <a
                  href="https://vidmk.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/55 py-2.5 px-3 rounded-xl hover:bg-white/10 hover:text-primary transition-colors font-medium"
                >
                  <ExternalLink className="w-4 h-4" /> Главный сайт vidmk.ru
                </a>
                <a
                  href="https://t.me/vidmkru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/55 py-2.5 px-3 rounded-xl hover:bg-white/10 hover:text-primary transition-colors font-medium"
                >
                  <Send className="w-4 h-4" /> Telegram-канал
                </a>
                <a
                  href="https://t.me/vidmkru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/55 py-2.5 px-3 rounded-xl hover:bg-white/10 hover:text-primary transition-colors font-medium"
                >
                  <HeadphonesIcon className="w-4 h-4" /> Поддержка
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}