import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Send, User, ChevronUp, ChevronDown } from "lucide-react";

function SpeakerCard({ speaker, isAdmin }) {
  const [adjusting, setAdjusting] = useState(false);
  const [yOffset, setYOffset] = useState(0);

  const handleSavePosition = async () => {
    await base44.entities.Speaker.update(speaker.id, { photo_position_y: yOffset });
    setAdjusting(false);
  };

  const objectPosition = `center ${yOffset}%`;

  return (
    <div className="group flex flex-col">
      <div className="aspect-square rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden relative mb-3">
        {speaker.photo_url ? (
          <img
            src={speaker.photo_url}
            alt={speaker.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <User className="w-12 h-12 text-white/15" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {isAdmin && (
          <button
            onClick={() => setAdjusting(!adjusting)}
            className="absolute top-2 right-2 bg-black/50 hover:bg-primary text-white text-xs px-2 py-1 rounded transition-colors"
          >
            {adjusting ? "✓" : "∘"}
          </button>
        )}
      </div>

      {adjusting && isAdmin ? (
        <div className="mb-3 flex flex-col gap-2">
          <div className="flex gap-1">
            <button
              onClick={() => setYOffset(Math.max(-50, yOffset - 10))}
              className="flex-1 bg-black/50 hover:bg-primary text-white text-xs py-1 rounded transition-colors"
            >
              <ChevronUp className="w-3 h-3 mx-auto" />
            </button>
            <button
              onClick={() => setYOffset(Math.min(50, yOffset + 10))}
              className="flex-1 bg-black/50 hover:bg-primary text-white text-xs py-1 rounded transition-colors"
            >
              <ChevronDown className="w-3 h-3 mx-auto" />
            </button>
          </div>
          <button
            onClick={handleSavePosition}
            className="bg-primary text-black text-xs font-bold px-2 py-1 rounded hover:bg-white transition-colors"
          >
            Сохранить
          </button>
        </div>
      ) : (
        <>
          <div className="font-display text-sm font-bold uppercase tracking-tight leading-tight text-white group-hover:text-primary transition-colors">
            {speaker.name}
          </div>
          {speaker.role && <div className="text-xs text-white/45 mt-1 leading-relaxed">{speaker.role}</div>}
        </>
      )}
    </div>
  );
}

export default function CreatorsSpeakers() {
  const [speakers, setSpeakers] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true }, "order", 50).then(setSpeakers);
    base44.auth.me().then((user) => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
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
            <SpeakerCard key={s.id} speaker={s} isAdmin={isAdmin} />
          ))}
        </div>
      </div>
    </section>
  );
}