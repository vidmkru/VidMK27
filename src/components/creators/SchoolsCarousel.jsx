import React, { useEffect, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function SchoolsCarousel() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    base44.entities.Shkola.filter({ is_active: true }, "order", 100)
      .then((data) => setSchools(shuffle(data)));
  }, []);

  if (!schools.length) return null;

  const doubled = [...schools, ...schools];

  return (
    <section className="py-16 md:py-24 bg-black overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 mb-8">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">
          <span className="w-8 h-px bg-primary" />Аккредитация
        </span>
        <h2 className="font-display text-[clamp(24px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
          Аккредитованные <span className="text-primary">ВУЗы, школы</span><br />и сообщества
        </h2>
      </div>

      <div className="relative">
        <div
          className="flex gap-4 animate-[scroll_60s_linear_infinite] hover:[animation-play-state:paused]"
          style={{ width: "max-content" }}
        >
          {doubled.map((school, i) => (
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
    </section>
  );
}