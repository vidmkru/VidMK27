import React from "react";

const SP = [
  { name: "Спикер 01", role: "YouTube · 4.2M подписчиков" },
  { name: "Спикер 02", role: "CMO · Beauty-бренд" },
  { name: "Спикер 03", role: "AI-продакшн · CEO" },
  { name: "Спикер 04", role: "VK Видео · топ-блогер" },
  { name: "Спикер 05", role: "Reels · 2.8M" },
  { name: "Спикер 06", role: "Режиссёр рекламы" },
  { name: "Спикер 07", role: "Shorts · кейсы FMCG" },
  { name: "Спикер 08", role: "CMO · финтех" },
  { name: "Спикер 09", role: "Продюсер YouTube" },
  { name: "Спикер 10", role: "CEO студии" },
  { name: "Спикер 11", role: "Инфлюенс-агентство" },
];

export default function Speakers() {
  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />09 / Спикеры и блогеры
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            <span className="text-primary">200+</span> спикеров,<br /> с каждым — можно поговорить.
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mt-12">
          {SP.map((s, i) => (
            <div key={i} className="aspect-[3/4] rounded-[14px] bg-gradient-to-b from-[#161616] to-[#080808] border border-white/10 relative overflow-hidden flex flex-col justify-end p-4 hover:border-primary hover:-translate-y-1 transition-all cursor-pointer">
              <div className="font-display text-[13px] text-white font-bold uppercase leading-tight tracking-tight relative z-10">{s.name}</div>
              <div className="text-[11px] text-white/55 mt-1.5 relative z-10 tracking-wider">{s.role}</div>
            </div>
          ))}
          <div className="aspect-[3/4] rounded-[14px] bg-primary border border-primary flex items-center justify-center text-black p-5 text-center">
            <div>
              <div className="font-display text-4xl font-black leading-none">+188</div>
              <div className="text-xs font-bold tracking-wider uppercase mt-2">полный список на форуме</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}