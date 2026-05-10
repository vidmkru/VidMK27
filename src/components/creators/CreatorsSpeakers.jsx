import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Send, User } from "lucide-react";

export default function CreatorsSpeakers() {
  const [speakers, setSpeakers] = useState([]);

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true }, "order", 50).then(setSpeakers);
  }, []);

  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="mb-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Спикеры
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
            <span className="text-primary">200+</span> спикеров
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {speakers.map((s) => (
            <div key={s.id} className="group flex flex-col">
              {/* Photo */}
              <div className="aspect-square rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden relative mb-3">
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
        </div>
      </div>
    </section>
  );
}