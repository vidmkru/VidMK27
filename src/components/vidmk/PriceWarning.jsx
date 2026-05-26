import React from "react";

export default function PriceWarning() {
  return (
    <div className="bg-primary/10 border-t border-b border-primary/30 py-4">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 text-center">
        <p className="text-sm text-primary font-semibold">
          ⚠️ Цены на билеты растут каждые 5 продаж. Купи сейчас — это выгоднее, чем завтра.
        </p>
      </div>
    </div>
  );
}