import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const DEADLINE = "2026-05-15T23:59:59";
const LABEL = "До повышения цен осталось:";
const CTA_TEXT = "К билетам";

export default function PriceCountdown({ onDismiss }) {
  const [visible, setVisible] = useState(false);
  const [show, setShow] = useState(false);
  const [time, setTime] = useState(null);

  useEffect(() => {
    const now = new Date();
    const lastDismissedTime = localStorage.getItem('priceCountdownDismissed');
    
    // Check if dismissed today and within 2-minute window
    if (lastDismissedTime) {
      const dismissed = new Date(lastDismissedTime);
      const isSameDay = dismissed.toDateString() === now.toDateString();
      const diffMinutes = (now - dismissed) / (1000 * 60);
      
      if (isSameDay && diffMinutes < 2) {
        // Still within 2-minute cooldown, skip showing
        return;
      }
    }
    
    // Show after 15 seconds
    const timer = setTimeout(() => {
      setVisible(true);
      setTimeout(() => setShow(true), 50);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const tick = () => {
      const now = new Date().getTime();
      const deadline = new Date(DEADLINE).getTime();
      const diff = deadline - now;

      if (diff <= 0) {
        setTime(null);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTime({ days, hours, minutes, seconds });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [visible]);

  const handleClose = () => {
    localStorage.setItem('priceCountdownDismissed', new Date().toISOString());
    setShow(false);
    setTimeout(() => {
      setVisible(false);
      onDismiss?.();
    }, 300);
  };

  if (!visible || !time) return null;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 px-3 py-2 sm:px-5 sm:py-4 shadow-2xl overflow-hidden`}
      style={{
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        background: "rgba(10,8,2,0.72)",
        transform: show ? "translateY(0)" : "translateY(100%)",
        transition: show
          ? "transform 5s cubic-bezier(0.16, 1, 0.3, 1), opacity 5s cubic-bezier(0.16, 1, 0.3, 1)"
          : "transform 5s cubic-bezier(0.4, 0, 0.6, 1), opacity 5s cubic-bezier(0.4, 0, 0.6, 1)",
        opacity: show ? 1 : 0,
      }}
    >
      {/* Animated shimmer layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(120deg, transparent 0%, rgba(249,209,72,0.10) 30%, rgba(249,209,72,0.22) 50%, rgba(249,209,72,0.10) 70%, transparent 100%)",
          backgroundSize: "200% 100%",
          animation: "shimmer-gold 5s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <style>{`
        @keyframes shimmer-gold {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
      <div className="max-w-[1280px] mx-auto">
        {/* Mobile layout */}
         <div className="flex sm:hidden flex-col gap-2.5 py-1">
           {/* Row 1: label + timer + close */}
           <div className="flex items-center justify-between gap-2">
             <div className="flex items-center gap-2 flex-1 min-w-0">
               <span className="text-white/60 font-semibold text-[10px] uppercase tracking-wider whitespace-nowrap">{LABEL}</span>
              <div className="flex gap-2 font-display font-black text-lg text-white">
                <div className="text-center">
                  <div className="leading-none">{String(time.days).padStart(2, '0')}</div>
                  <div className="text-[8px] text-white/50 font-text uppercase">дн</div>
                </div>
                <span className="text-white/40 self-start mt-0.5">:</span>
                <div className="text-center">
                  <div className="leading-none">{String(time.hours).padStart(2, '0')}</div>
                  <div className="text-[8px] text-white/50 font-text uppercase">ч</div>
                </div>
                <span className="text-white/40 self-start mt-0.5">:</span>
                <div className="text-center">
                  <div className="leading-none">{String(time.minutes).padStart(2, '0')}</div>
                  <div className="text-[8px] text-white/50 font-text uppercase">мин</div>
                </div>
                <span className="text-white/40 self-start mt-0.5">:</span>
                <div className="text-center">
                  <div className="leading-none">{String(time.seconds).padStart(2, '0')}</div>
                  <div className="text-[8px] text-white/50 font-text uppercase">сек</div>
                </div>
              </div>
            </div>
            <button onClick={handleClose} className="w-6 h-6 flex items-center justify-center text-white hover:text-yellow-400 transition-colors shrink-0">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          {/* Row 2: button full width */}
          <button
            onClick={() => scrollTo("price")}
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-[13px] py-2 rounded-full transition-colors"
          >
            {CTA_TEXT}
          </button>
        </div>

        {/* Desktop layout */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <span className="text-white font-semibold text-base whitespace-nowrap">{LABEL}</span>
            <div className="flex gap-3 font-display font-black text-3xl text-white">
              <div className="text-center">
                <div className="leading-none">{String(time.days).padStart(2, '0')}</div>
                <div className="text-xs text-white/70 font-text font-semibold uppercase mt-1">дней</div>
              </div>
              <div className="text-center">
                <div className="leading-none">{String(time.hours).padStart(2, '0')}</div>
                <div className="text-xs text-white/70 font-text font-semibold uppercase mt-1">часов</div>
              </div>
              <div className="text-center">
                <div className="leading-none">{String(time.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-white/70 font-text font-semibold uppercase mt-1">минут</div>
              </div>
              <div className="text-center">
                <div className="leading-none">{String(time.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-white/70 font-text font-semibold uppercase mt-1">секунд</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scrollTo("price")}
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-sm px-6 py-2 rounded-full transition-colors whitespace-nowrap"
            >
              {CTA_TEXT}
            </button>
            <button onClick={handleClose} className="w-8 h-8 flex items-center justify-center text-white hover:text-yellow-400 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}