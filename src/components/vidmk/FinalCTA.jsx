import React from "react";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="apply" className="bg-primary text-black py-24 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-60" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10 text-center flex flex-col items-center gap-7">
        <span className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-black text-white border-black rounded-full text-xs tracking-widest uppercase font-semibold">
          Осталось 22 места для брендов
        </span>
        <h2 className="font-display text-[clamp(32px,5.5vw,80px)] leading-none uppercase font-black tracking-tight max-w-[1000px]">
          Ваш бренд <br />должен быть <br /><span className="bg-black text-primary px-1">здесь</span>.
        </h2>
        <p className="text-lg max-w-[620px] text-black/75 leading-relaxed">
          Пока вы читаете этот лендинг, 14 брендов уже забронировали стенды. Оставьте заявку — менеджер свяжется в течение 2 часов.
        </p>
        <button className="inline-flex items-center gap-3 bg-black text-primary font-bold text-base px-11 py-[22px] rounded-full tracking-wider uppercase hover:bg-white hover:text-black transition-all">
          Забронировать место <ArrowRight className="w-4 h-4" />
        </button>
        <div className="flex gap-5 text-[13px] font-semibold text-black/70 tracking-wider uppercase flex-wrap justify-center mt-2.5">
          <span>29–30 мая 2026</span><span>·</span><span>Soluxe Hotel Moscow</span><span>·</span><span>+7 (495) 000-00-00</span>
        </div>
      </div>
    </section>
  );
}