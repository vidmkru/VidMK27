import React from "react";
import { MapPin, ArrowRight } from "lucide-react";

export default function Venue() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 72, behavior: "smooth" });
  };

  return (
    <section id="venue" className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://s0.rbk.ru/v6_top_pics/resized/1200xH/media/img/0/32/756645292435320.png')" }}
      />
      <div className="absolute inset-0 bg-black/75" />

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Место проведения
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black text-white whitespace-nowrap">
                Где и <span className="text-primary">когда.</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-8">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <ArrowRight className="w-4 h-4 shrink-0" />
                  <span className="font-display text-sm uppercase font-bold tracking-wider">Площадка</span>
                </div>
                <p className="font-display text-xl font-black uppercase tracking-tight text-white leading-tight">
                  Soluxe Hotel<br />Moscow
                </p>
                <p className="text-sm text-white/50">Ленинградский просп., 39, стр. 79</p>
              </div>

              <div className="w-px bg-white/10 hidden sm:block" />

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <ArrowRight className="w-4 h-4 shrink-0" />
                  <span className="font-display text-sm uppercase font-bold tracking-wider">Дата</span>
                </div>
                <p className="font-display text-xl font-black uppercase tracking-tight text-white leading-tight">
                  29–30 мая 2026
                </p>
                <p className="text-sm text-white/50">10:00 — 20:00</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => scrollTo("price")}
                className="inline-flex items-center gap-2 bg-primary text-black font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:bg-white transition-colors"
              >
                Купить билет <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://rasp.vidmk.ru/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 text-white font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:border-primary hover:text-primary transition-colors"
              >
                Программа 2026
              </a>
            </div>
          </div>

          {/* Right — pin visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-64 h-64">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" style={{ animationDuration: "3s" }} />
              <div className="absolute inset-4 rounded-full border border-primary/50" />
              {/* Center pin */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/60 flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}