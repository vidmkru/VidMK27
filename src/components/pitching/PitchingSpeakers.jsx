import React from "react";
import { speakersByAppearance } from "@/data";

const speakers = speakersByAppearance(["Pitch"]);

export default function PitchingSpeakers() {
  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Жюри и <span className="text-primary">спикеры</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {speakers.map((speaker) => (
            <div key={speaker.id} className="flex flex-col items-center text-center group">
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-[#0a0a0a] border border-white/10 hover:border-primary/40 transition-colors relative">
                {speaker.photo_url ? (
                  <img
                    src={speaker.photo_url}
                    alt={speaker.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                ) : null}
              </div>
              <h3 className="font-bold text-sm uppercase tracking-tight line-clamp-2 mb-1">
                {speaker.name}
              </h3>
              {speaker.role && (
                <p className="text-xs text-white/50 line-clamp-2">
                  {speaker.role}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}