import React, { useState } from "react";
import { User } from "lucide-react";
import { speakers as allSpeakers } from "@/data";

const specialGuests = allSpeakers.filter((s) => s.appearance?.includes("Special"));

function SpeakerCard({ speaker }) {
  return (
    <div className="group flex flex-col">
      <div className="aspect-square rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden relative mb-3">
        {speaker.photo_url ? (
          <img
            src={speaker.photo_url}
            alt={speaker.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: "center 0%" }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <User className="w-12 h-12 text-white/15" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="font-display text-sm font-bold uppercase tracking-tight leading-tight text-white group-hover:text-primary transition-colors">
        {speaker.name}
      </div>
      {speaker.role && <div className="text-xs text-white/45 mt-1 leading-relaxed">{speaker.role}</div>}
    </div>
  );
}

const SCHEDULE_CARD = (
  <a
    href="https://rasp.vidmk.ru/"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex flex-col items-center justify-center aspect-square rounded-2xl bg-[#0a0a0a] border-2 border-primary/50 overflow-hidden relative"
    style={{
      background: "linear-gradient(90deg, #0a0a0a 0%, #0a0a0a 50%, rgba(249, 209, 72, 0.1) 50.5%, #0a0a0a 51%, #0a0a0a 100%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 2s infinite"
    }}
  >
    <style>{`
      @keyframes shimmer {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    `}</style>
    <div className="text-center">
      <div className="font-display text-xs font-bold uppercase tracking-tight text-white text-center leading-tight">
        Страница<br />полного<br />расписания
      </div>
    </div>
  </a>
);

// On mobile: show 11 speakers + schedule card (12 total), then load 12 more per tap
// On desktop: show all speakers + schedule card
const MOBILE_INITIAL = 11;
const MOBILE_STEP = 12;

export default function CreatorsSpeakers({ appearance = ["Main"] }) {
  const speakers = allSpeakers.filter(
    (s) => s.appearance?.some((a) => appearance.includes(a)) && !s.appearance?.includes("Special")
  );
  const [mobileVisible, setMobileVisible] = useState(MOBILE_INITIAL);

  const hasMore = mobileVisible < speakers.length;

  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">

        {/* SPECIAL GUESTS */}
        {specialGuests.length > 0 && (
          <div className="mb-16 rounded-3xl border border-purple-500/40 bg-purple-950/20 p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-end gap-4">
              <div>
                <span className="inline-flex items-center gap-2 text-xs tracking-[.18em] uppercase text-purple-400 font-semibold mb-3">
                  <span className="w-8 h-px bg-purple-400" />Особые гости форума
                </span>
                <h2 className="font-display text-[clamp(22px,3vw,44px)] leading-[1.05] tracking-tight uppercase font-black">
                  Специальные <span className="text-purple-400">гости</span>
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {specialGuests.map((s) => (
                <SpeakerCard key={s.id} speaker={s} />
              ))}
            </div>
          </div>
        )}

        {/* MAIN SPEAKERS */}
        <div className="mb-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
            <span className="text-primary">200+</span> спикеров
          </h2>
          <a
            href="https://rasp.vidmk.ru/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors"
          >
            Полное расписание →
          </a>
        </div>

        {/* Desktop: all speakers + schedule card */}
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {speakers.map((s) => (
            <SpeakerCard key={s.id} speaker={s} />
          ))}
          {SCHEDULE_CARD}
        </div>

        {/* Mobile: limited speakers + schedule card + load more */}
        <div className="grid grid-cols-2 gap-4 sm:hidden">
          {speakers.slice(0, mobileVisible).map((s) => (
            <SpeakerCard key={s.id} speaker={s} />
          ))}
          {SCHEDULE_CARD}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-6 sm:hidden">
            <button
              onClick={() => setMobileVisible((v) => v + MOBILE_STEP)}
              className="border border-primary/40 text-primary font-bold text-sm px-8 py-3 rounded-full uppercase tracking-wider hover:bg-primary hover:text-black transition-colors"
            >
              Показать больше
            </button>
          </div>
        )}
      </div>
    </section>
  );
}