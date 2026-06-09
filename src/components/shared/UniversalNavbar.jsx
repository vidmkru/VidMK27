import React, { useState, useEffect, useRef } from "react";
import { X, Menu, Send, Phone, Settings } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";

export default function UniversalNavbar({ sections = [] }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [numIndex, setNumIndex] = useState(0);
  const NUMS = ["26", "27"];

  useEffect(() => {
    const interval = setInterval(() => {
      setNumIndex(v => (v + 1) % NUMS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    base44.auth.me().then(u => { if (u?.role === "admin") setIsAdmin(true); }).catch(() => {});
  }, []);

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
    { label: "Развитие комьюнити", href: "/community" },
    { label: "Чаты городов", href: "/regions" },
    { label: "Полное расписание", href: "https://rasp.vidmk.ru", external: true, color: "text-purple-400" },
  ];

  const SUPPORT = [
    { label: "+7 993 343 3411", href: "tel:+79933433411", icon: Phone },
    { label: "Telegram поддержка", href: "https://t.me/VidMK_support", icon: Send },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b border-white/5 pt-[max(0.5rem,env(safe-area-inset-top))] ${
        scrolled
          ? "bg-black/40 backdrop-blur-3xl shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
          : "bg-white/5 backdrop-blur-2xl"
      }`}
      style={{ transition: "all 3s ease-out" }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center h-14 w-full gap-6">
          {/* Logo */}
          <button 
            onClick={goHome} 
            className="font-display text-[22px] font-black tracking-tight text-white hover:text-primary transition-colors shrink-0"
          >
            <span className="text-white">VIDMK</span><span className="text-primary inline-block overflow-hidden align-baseline" style={{ height: "1em", lineHeight: "1em" }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={NUMS[numIndex]}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  style={{ display: "inline-block", lineHeight: "1em" }}
                >
                  {NUMS[numIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>

          {/* Desktop links - sections left */}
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
          <div className="hidden lg:flex items-center gap-3 ml-auto shrink-0">
            <a href="tel:+79933433411" className="text-sm text-white/55 hover:text-primary transition-colors">
              +7 993 343 3411
            </a>
            <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="text-sm text-white/55 hover:text-primary transition-colors">
              TG поддержка
            </a>
            <a href="https://t.me/vidmkru" target="_blank" rel="noopener noreferrer" className="text-sm text-white/55 hover:text-primary transition-colors">
              TG канал
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-auto lg:ml-0 shrink-0">
            {isAdmin && (
              <a
                href="https://app.base44.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Панель управления"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Settings className="w-4 h-4 text-white/50" />
              </a>
            )}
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
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed top-[56px] left-0 right-0 z-40 bg-white/10 backdrop-blur-3xl border-b border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            <div className="max-w-[1280px] mx-auto px-5 py-2 flex flex-col gap-0 w-full">
              {/* Sections of current page */}
              {sections.length > 0 && (
                <>
                  {sections.map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => scrollTo(id)}
                      className="text-right text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors block w-fit ml-auto"
                    >
                      {label}
                    </button>
                  ))}
                </>
              )}

              {/* Pages */}
              <div className="mt-1.5 pt-1.5 border-t border-white/10 w-full text-right">
                {PAGES.map((page) => (
                    <a
                      key={page.href}
                      href={page.href}
                      target={page.external ? "_blank" : undefined}
                      rel={page.external ? "noopener noreferrer" : undefined}
                      className={`text-right text-sm font-medium py-2 px-3 rounded-lg transition-colors w-fit ml-auto block ${
                        page.color 
                          ? `${page.color} bg-purple-500/10 hover:bg-purple-500/20`
                          : location.pathname === page.href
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
                {SUPPORT.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-2 text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors w-fit ml-auto"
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
                   className="flex items-center gap-2 text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors w-fit ml-auto"
                 >
                   <Send className="w-4 h-4" />
                   <span>Telegram канал форума</span>
                 </a>
              </div>

              {/* Ecosystem */}
              <div className="mt-1.5 pt-1.5 border-t border-white/10 w-full text-right">
                <a
                  href="/creators#ecosystem"
                  onClick={() => setMenuOpen(false)}
                  className="text-right text-sm text-white/70 font-medium py-2 px-3 rounded-lg hover:bg-white/10 hover:text-primary transition-colors block w-fit ml-auto"
                >
                  VidMK Экосистема
                </a>
              </div>

              {/* Admin */}
              {isAdmin && (
                <div className="mt-1.5 pt-1.5 border-t border-white/10 w-full text-right pb-1">
                  <a
                    href="https://app.base44.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-white/30 font-medium py-2 px-3 rounded-lg hover:bg-white/5 hover:text-white/60 transition-colors w-fit ml-auto"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Панель управления</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}