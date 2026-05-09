import React from "react";

const ITEMS = "Видеомаркетинг · ★ · YouTube · ★ · Нейросети · ★ · Продакшн · ★ · Reels · ★ · Shorts · ★ · Influence-маркетинг · ★ · Брендированный контент · ★ · Performance Video · ★ · UGC · ★ · Продвижение · ★ · AI-видео · ★ · Креатив · ★ · ";

export default function Ticker() {
  return (
    <div className="border-y border-white/10 py-5 overflow-hidden bg-[#050505] mb-20 md:mb-28">
      <div className="flex gap-12 whitespace-nowrap font-display text-xl text-white/55 font-bold" style={{ animation: "scroll 40s linear infinite" }}>
        <span className="inline-flex items-center gap-12">{ITEMS}</span>
        <span className="inline-flex items-center gap-12">{ITEMS}</span>
      </div>
    </div>
  );
}