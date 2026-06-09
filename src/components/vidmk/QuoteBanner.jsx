import React, { useRef, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function QuoteBanner({ photo, quote, highlight, sub, objectPosition = "center" }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      setOffset(center * 0.22);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div ref={ref} className="relative h-[58vh] min-h-[400px] overflow-hidden flex items-center justify-center hidden">
      {/* Parallax photo */}
      <div
        className="absolute inset-0 hidden"
        style={{ transform: `translateY(${offset}px) scale(1.18)`, willChange: "transform" }}>
        
        <img
          src={photo}
          alt=""
          className="w-full h-full object-cover hidden"
          style={{ objectPosition }} />
        
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/60 hidden" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black to-transparent hidden" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 w-full max-w-[1000px] mx-auto flex flex-col items-center gap-5">
        <span className="font-display text-primary text-[72px] leading-none opacity-25 -mb-4 select-none hidden">"</span>
        <p className="font-display text-[clamp(18px,2.6vw,36px)] font-black uppercase leading-[1.12] tracking-tight text-white text-balance">
          <span className="block hidden">{quote}</span>
          {highlight &&
          <span className="block text-primary hidden">{highlight}</span>
          }
        </p>
        {sub &&
        <div className="flex items-center gap-3 mt-1 hidden">
            <span className="w-10 h-px bg-primary/50" />
            <span className="text-[11px] tracking-[.18em] uppercase text-white/40 font-semibold">{sub}</span>
            <span className="w-10 h-px bg-primary/50" />
          </div>
        }
        <button
          onClick={() => scrollTo("price")}
          className="mt-2 inline-flex items-center gap-2.5 bg-primary text-black font-bold text-[13px] px-7 py-[14px] rounded-full tracking-wider uppercase hover:bg-white hover:-translate-y-0.5 transition-all hidden">
          
          Купить билет на VIDMK27 <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>);

}