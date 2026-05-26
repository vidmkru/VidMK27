import React from "react";

export default function PriceWarning() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-primary text-black py-2.5 px-4">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
        <p className="text-xs md:text-sm font-bold">
          ⚡ Цены растут каждые 5 продаж — чем позже покупаешь, тем дороже. Сейчас выгоднее всего.
        </p>
        <a
          href="#price"
          onClick={(e) => { e.preventDefault(); document.getElementById("price")?.scrollIntoView({ behavior: "smooth" }); }}
          className="shrink-0 bg-black text-primary font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors whitespace-nowrap"
        >
          Купить билет
        </a>
      </div>
    </div>
  );
}