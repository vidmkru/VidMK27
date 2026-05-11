import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function PitchingSpeakers() {
  const [speakers, setSpeakers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true, appearance: { $in: ["Pitch"] } }, "order", 100)
      .then(setSpeakers)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Жюри и <span className="text-primary">спикеры</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {speakers.map((speaker) => (
            <div key={speaker.id} className="flex flex-col items-center text-center">
              {speaker.photo_url && (
                <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-[#0a0a0a] border border-white/10 hover:border-primary/40 transition-colors">
                  <img
                    src={speaker.photo_url}
                    alt={speaker.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}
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