import React, { useEffect, useRef, useState, useCallback } from "react";
import { base44 } from "@/api/base44Client";
import { ChevronLeft, ChevronRight } from "lucide-react";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const CARD_WIDTH = 276; // 260px + 16px gap

export default function SchoolsCarousel() {
  const [schools, setSchools] = useState([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    base44.entities.Shkola.filter({ is_active: true }, "order", 100)
      .then((data) => setSchools(shuffle(data)));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (schools.length ? (c + 1) % schools.length : 0));
  }, [schools.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (schools.length ? (c - 1 + schools.length) % schools.length : 0));
  }, [schools.length]);

  useEffect(() => {
    if (!schools.length || paused) return;
    intervalRef.current = setInterval(next, 3000);
    return () => clearInterval(intervalRef.current);
  }, [schools.length, paused, next]);

  if (!schools.length) return null;

  // Show ~4 cards on desktop, shift by current index
  const visibleCount = 4;
  const offset = current * CARD_WIDTH;

  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">
          <span className="w-8 h-px bg-primary" />Аккредитация
        </span>
        <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
          <div>
            <h2 className="font-display text-[clamp(24px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
              Аккредитованные <span className="text-primary">ВУЗы, школы</span><br />и сообщества
            </h2>
            <p className="text-xs text-white/40 mt-3 leading-relaxed">
              Для добавления вашего ВУЗа или школы напишите Марии Денисюк{" "}
              <a href="https://t.me/marydeniks" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors">@marydeniks</a>
              {" "}·{" "}
              <a href="tel:+79253391714" className="text-primary hover:text-white transition-colors">+7 925 339 1714</a>
            </p>
          </div>
          {/* Arrows */}
          <div className="flex gap-2 shrink-0">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary hover:text-black transition-colors flex items-center justify-center text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary hover:text-black transition-colors flex items-center justify-center text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel track */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {[...schools, ...schools].map((school, i) => (
              <div
                key={`${school.id}-${i}`}
                className="w-[260px] flex-shrink-0 bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:border-primary/40 transition-colors"
              >
                <div className="w-full h-16 rounded-xl bg-white/5 flex items-center justify-center overflow-hidden">
                  {school.logo_url ? (
                    <img
                      src={school.logo_url}
                      alt={school.name}
                      className="max-h-12 max-w-[200px] object-contain"
                    />
                  ) : (
                    <span className="text-[10px] text-white/20 uppercase tracking-wider font-bold text-center px-2 leading-tight">
                      {school.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-display text-[13px] font-black uppercase tracking-tight leading-tight text-white mb-1">
                    {school.name}
                  </div>
                  <p className="text-[11px] text-white/45 leading-relaxed line-clamp-4">
                    {school.description}
                  </p>
                </div>
                {school.website_url && (
                  <a
                    href={school.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-[11px] text-primary font-bold hover:text-white transition-colors"
                  >
                    Сайт →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-1.5 mt-6 justify-center">
          {schools.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-primary" : "w-1.5 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}