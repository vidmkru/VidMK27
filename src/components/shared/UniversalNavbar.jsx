import React, { useState, useEffect } from "react";
import { X, Menu, Send, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

export default function UniversalNavbar({ sections = [] }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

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

  const goHome = () => {
    navigate("/creators");
    setMenuOpen(false);
  };

  const PAGES = [
    { label: "Главная", href: "/creators" },
    { label: "Для бизнеса", href: "/biz" },
    { label: "Питчинг", href: "/pitching" },
    { label: "Инвестзал", href: "/investzal" },
  ];

  const SUPPORT = [
    { label: "+7 916 994 4767", href: "tel:+79169944767", icon: Phone },
    { label: "Telegram поддержка", href: "https://t.me/VidMK_support", icon: Send },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 pt-[max(0.5rem,env(safe-area-inset-top))] ${
        scrolled
          ? "bg-black/40 backdrop-blur-3xl shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
          : "bg-white/5 backdrop-blur-2xl"
      }`}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between h-14 w-full">
          {/* Logo */}
          <button 
            onClick={goHome} 
            className="font-display text-[22px] font-black tracking-tight text-white hover:text-primary transition-colors"
          >
            VidMK<span className="text-primary">26</span>
          </button>

          {/* Right section */}
          <div className="flex items-center gap-6 ml-auto">
            {/* Desktop links - sections */}
            {sections.length > 0 && (
              <div className="hidden lg:flex items-center gap-6 text-sm text-white/55 font-medium">
                {sections.map(([id, label]) => (
                  <button 
                    key={id} 
                    onClick={() => scrollTo(id)} 
                    className="hover:text-primary transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            {/* Desktop support links */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+79169944767" className="text-sm text-white/55 hover:text-primary transition-colors">
                +7 916 994 4767
              </a>
              <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="text-sm text-white/55 hover:text-primary transition-colors">
                TG поддержка
              </a>
              <a href="https://t.me/vidmkru" target="_blank" rel="noopener noreferrer" className="text-sm text-white/55 hover:text-primary transition-colors">
                TG канал
              </a>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
            <button
              onClick={() => scrollTo("price")}
              className="bg-primary text-black font-bold text-[11px] px-4 py-2 rounded-full tracking-wider uppercase hover:bg-white transition-colors"
            >
              Билеты
            </button>
            <button
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Меню"
            >
              {menuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
            </div>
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
            className="fixed top-[56px] left-0 right-0 z-40 bg-white/10 backdrop-blur-3xl border-b border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            <div className="max-w-[1280px] mx-auto px-5 py-2 flex flex-col gap-0 w-full">
              {/* Sections of current page */}
              {sections.length > 0 && (
                <>
                  <div className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold py-1.5 px-3 text-right w-full">Разделы страницы</div>
                  {sections.map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => scrollTo(id)}
                      className="w-full text-right text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors"
                    >
                      {label}
                    </button>
                  ))}
                </>
              )}

              {/* Pages */}
              <div className="mt-1.5 pt-1.5 border-t border-white/10 w-full text-right">
                <div className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold py-1.5 px-3">Страницы сайта</div>
                {PAGES.map((page) => (
                    <a
                      key={page.href}
                      href={page.href}
                      className={`block w-full text-right text-sm font-medium py-2 px-3 rounded-lg transition-colors ${
                        location.pathname === page.href
                          ? "text-primary bg-primary/10"
                          : "text-white/70 hover:bg-white/10 hover:text-primary"
                      }`}
                    >
                      {page.label}
                    </a>
                  ))}
              </div>

              {/* Support */}
              <div className="mt-1.5 pt-1.5 border-t border-white/10 w-full text-right">
                <div className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold py-1.5 px-3">Поддержка</div>
                {SUPPORT.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-2 text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors justify-end"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                 <a
                   href="https://t.me/vidmkru"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex items-center gap-2 text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors justify-end"
                 >
                   <Send className="w-4 h-4" />
                   <span>Telegram канал форума</span>
                 </a>
              </div>

              {/* Ecosystem */}
              <div className="mt-1.5 pt-1.5 border-t border-white/10 w-full text-right">
                <button
                  onClick={() => scrollTo("ecosystem")}
                  className="block w-full text-right text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors"
                >
                  VidMK Экосистема
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}