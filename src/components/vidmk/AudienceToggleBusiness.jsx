import React, { useState } from "react";

export default function AudienceToggleBusiness() {
  const [isBusiness, setIsBusiness] = useState(true);

  const handleToggle = () => {
    if (isBusiness) {
      // switching to creator = go to creators page
      window.open("https://vidmk.ru", "_blank");
    } else {
      setIsBusiness(true);
    }
  };

  return (
    <div className="bg-black border-y border-white/10 py-5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4">

        {/* Left: Creator */}
        <div className="flex-1 text-left">
          <p className="text-[10px] tracking-[.18em] uppercase text-white/40 mb-1">перейти на страницу для креаторов</p>
          <a
            href="https://vidmk.ru"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-[clamp(18px,3vw,40px)] font-black uppercase leading-none text-white/40 hover:text-white transition-colors"
          >
            Я — создатель
          </a>
          <p className="text-[10px] text-white/30 mt-1 tracking-wider">кино / видео / ии контент</p>
        </div>

        {/* Toggle */}
        <button
          onClick={handleToggle}
          className="shrink-0 flex items-center justify-center"
          aria-label="Переключить аудиторию"
        >
          <div className="relative w-16 h-9 rounded-full bg-primary flex items-center px-1 transition-all">
            <div className={`w-7 h-7 rounded-full bg-black shadow-md transition-transform duration-300 ${isBusiness ? "translate-x-7" : "translate-x-0"}`} />
          </div>
        </button>

        {/* Right: Business */}
        <div className="flex-1 text-right">
          <p className="text-[10px] tracking-[.18em] uppercase text-primary mb-1">остаться на этой странице</p>
          <div className="font-display text-[clamp(18px,3vw,40px)] font-black uppercase leading-none text-white">
            Я — заказчик видео
          </div>
          <p className="text-[10px] text-white/50 mt-1 tracking-wider">бизнес / маркетинг / инвестор</p>
        </div>

      </div>
    </div>
  );
}