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

const CARD_WIDTH = 276; // 260px card + 16px gap

export default function SchoolsCarousel() {
  const [schools, setSchools] = useState([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [transitioning, setTransitioning] = useState(true);
  const trackRef = useRef(null);

  useEffect(() => {
    base44.entities.Shkola.filter({ is_active: true }, "order", 100)
      .then((data) => setSchools(shuffle(data)));
  }, []);

  const goNext = useCallback(() => {
    setTransitioning(true);
    setIndex((i) => i + 1);
  }, []);

  const goPrev = useCallback(() => {
    setTransitioning(true);
    setIndex((i) => i - 1);
  }, []);

  // Auto-play
  useEffect(() => {
    if (!schools.length || paused) return;
    const id = setInterval(goNext, 3000);
    return () => clearInterval(id);
  }, [schools.length, paused, goNext]);

  // Infinite loop: when we reach a clone, silently jump
  const handleTransitionEnd = useCallback(() => {
    if (!schools.length) return;
    if (index >= schools.length) {
      setTransitioning(false);
      setIndex(0);
    } else if (index < 0) {
      setTransitioning(false);
      setIndex(schools.length - 1);
    }
  }, [index, schools.length]);

  if (!schools.length) return null;

  // Render: clones at start and end for seamless loop
  const items = [...schools, ...schools, ...schools];
  // Real items start at offset = schools.length (middle copy)
  const realIndex = index + schools.length;
  const offset = realIndex * CARD_WIDTH;

  const dotIndex = ((index % schools.length) + schools.length) % schools.length;

  return (
    <section
      className="py-16 md:py-24 bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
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
          <div className="flex gap-2 shrink-0">
            <button
              onClick={goPrev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary hover:text-black transition-colors flex items-center justify-center text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary hover:text-black transition-colors flex items-center justify-center text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex gap-4"
            style={{
              transform: `translateX(-${offset}px)`,
              transition: transitioning ? "transform 0.5s ease" : "none",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {items.map((school, i) => (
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

        <div className="flex gap-1.5 mt-6 justify-center">
          {schools.map((_, i) => (
            <button
              key={i}
              onClick={() => { setTransitioning(true); setIndex(i); }}
              className={`h-1.5 rounded-full transition-all ${i === dotIndex ? "w-6 bg-primary" : "w-1.5 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}