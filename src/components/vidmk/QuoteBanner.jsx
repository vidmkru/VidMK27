import React, { useRef, useEffect, useState } from "react";

const PHOTO = "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/04933388f_VidMK25_1_DSC00504.jpg";

export default function QuoteBanner() {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      setOffset(center * 0.25);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} className="relative h-[60vh] min-h-[420px] overflow-hidden flex items-center justify-center">
      {/* Parallax photo */}
      <div
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${offset}px) scale(1.15)` }}
      >
        <img
          src={PHOTO}
          alt="VidMK форум"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Top & bottom gradient fade */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />

      {/* Quote */}
      <div className="relative z-10 text-center px-6 max-w-[860px] mx-auto">
        <span className="block font-display text-primary text-[clamp(48px,7vw,96px)] leading-none opacity-30 mb-2 -mt-4">"</span>
        <p className="font-display text-[clamp(20px,2.8vw,40px)] font-black uppercase leading-[1.1] tracking-tight text-white">
          Здесь бизнес встречает контент,<br />
          <span className="text-primary">а контент — становится деньгами.</span>
        </p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <span className="w-12 h-px bg-primary/60" />
          <span className="text-[11px] tracking-[.2em] uppercase text-white/40 font-semibold">VidMK26 · 29–30 мая 2026</span>
          <span className="w-12 h-px bg-primary/60" />
        </div>
      </div>
    </div>
  );
}