import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Send, User } from "lucide-react";

export default function CreatorsSpeakers() {
  const [speakers, setSpeakers] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true }, "order", 50).then(setSpeakers);
  }, []);

  const visible = showAll ? speakers : speakers.slice(0, 9);

  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Спикеры
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
              <span className="text-primary">200+</span> спикеров,<br />с каждым — можно поговорить.
            </h2>
          </div>
          <a
            href="https://rasp.vidmk.ru/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors"
          >
            Все спикеры →
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {visible.map((s) => (
            <div key={s.id} className="group flex flex-col">
              {/* Photo */}
              <div className="aspect-[3/4] rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden relative mb-3">
                {s.photo_url ? (
                  <img src={s.photo_url} alt={s.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <User className="w-12 h-12 text-white/15" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              {/* Info below card */}
              <div className="font-display text-sm font-bold uppercase tracking-tight leading-tight text-white group-hover:text-primary transition-colors">{s.name}</div>
              {s.role && <div className="text-xs text-white/45 mt-1 leading-relaxed">{s.role}</div>}
            </div>
          ))}

          {/* "All speakers" card */}
          <a
            href="https://rasp.vidmk.ru/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col"
          >
            <div className="aspect-[3/4] rounded-2xl bg-primary border border-primary flex items-center justify-center hover:bg-white transition-colors mb-3">
              <div className="text-center px-4">
                <div className="font-display text-4xl font-black leading-none text-black">200+</div>
                <div className="text-xs font-bold tracking-wider uppercase mt-2 text-black">полный список</div>
                <div className="text-[10px] font-bold tracking-wider uppercase mt-2 underline underline-offset-2 text-black">rasp.vidmk.ru →</div>
              </div>
            </div>
            <div className="font-display text-sm font-bold uppercase tracking-tight text-primary">Все спикеры</div>
          </a>
        </div>

        {speakers.length > 9 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 border border-white/20 text-white/60 text-sm px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-colors"
            >
              {showAll ? "Свернуть" : `Показать ещё ${speakers.length - 9}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}