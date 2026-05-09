import React from "react";

export default function Pains() {
  return (
    <section id="pains" className="pt-20 md:pt-28 pb-0 bg-gradient-to-b from-black via-[#060606] to-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="mb-16 max-w-[720px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Для кого
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Видео — уже не опция. <span className="text-primary">Это новый стандарт</span> для любого бизнеса.
          </h2>
          <p className="text-lg text-white/55 leading-relaxed">
            Бренды, которые не говорят на языке видео в 2026 году, просто не слышны. Алгоритмы всех платформ отдают приоритет видеоконтенту.
          </p>
        </div>
      </div>
    </section>
  );
}