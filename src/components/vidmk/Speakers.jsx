import React from "react";
import { User } from "lucide-react";
import { speakersByAppearance } from "@/data";

function SpeakerCard({ speaker }) {
  return (
    <div className="aspect-[3/4] rounded-[14px] bg-gradient-to-b from-[#161616] to-[#080808] border border-white/10 relative overflow-hidden flex flex-col justify-end hover:border-primary transition-all group cursor-pointer">
      {speaker.photo_url ? (
        <img src={speaker.photo_url} alt={speaker.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <User className="w-12 h-12 text-white/15" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

      <div className="relative z-10 p-4">
        <div className="font-display text-[13px] text-white font-bold uppercase leading-tight tracking-tight">{speaker.name}</div>
        {speaker.role && <div className="text-[11px] text-white/55 mt-1.5 tracking-wider">{speaker.role}</div>}
      </div>
    </div>
  );
}

export default function Speakers({ appearance = ["Biz"] }) {
  const speakers = speakersByAppearance(appearance).slice(0, 50);

  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-7 flex-wrap gap-4">
          <div className="max-w-[900px]">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Спикеры и блогеры
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
              <span className="text-primary">200+</span> спикеров,<br /> с каждым — можно поговорить.
            </h2>
          </div>
        </div>

        {speakers.length === 0 ? (
          <div className="mt-12 text-center py-16 border border-dashed border-white/15 rounded-2xl text-white/30 text-sm">
            Спикеры пока не добавлены.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mt-4">
            {speakers.map((s) => (
              <SpeakerCard key={s.id} speaker={s} />
            ))}
            <a
              href="https://rasp.vidmk.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-[3/4] rounded-[14px] bg-primary border border-primary flex items-center justify-center text-black p-5 text-center hover:bg-white transition-colors"
            >
              <div>
                <div className="font-display text-4xl font-black leading-none">200+</div>
                <div className="text-xs font-bold tracking-wider uppercase mt-2">полный список на форуме</div>
                <div className="text-[10px] font-bold tracking-wider uppercase mt-3 underline underline-offset-2">rasp.vidmk.ru →</div>
              </div>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}