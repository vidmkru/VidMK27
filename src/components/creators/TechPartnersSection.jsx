import React, { useEffect, useState, useRef } from "react";
import { base44 } from "@/api/base44Client";

function TiltCard({ partner, isLarge }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -12;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 12;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };

  const inner = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`flex items-center justify-center p-3 sm:p-5 rounded-xl bg-white cursor-pointer ${isLarge ? "min-h-[96px] sm:min-h-[144px]" : "min-h-[56px] sm:min-h-[72px]"}`}
      style={{ transition: "transform 0.15s ease", willChange: "transform" }}
    >
      {partner.logo_url ? (
        <img src={partner.logo_url} alt={partner.name} className={`${isLarge ? "h-10 sm:h-20" : "h-8 sm:h-14"} max-w-[85%] sm:max-w-[150px] object-contain`} />
      ) : (
        <span className="text-black font-bold text-xs sm:text-sm text-center leading-tight line-clamp-2">{partner.name}</span>
      )}
    </div>
  );

  return partner.website_url ? (
    <a href={partner.website_url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : inner;
}

export default function TechPartnersSection() {
  const [logos, setLogos] = useState([]);

  useEffect(() => {
    base44.entities.Logo.filter({ is_active: true }, "order", 100)
      .then(setLogos)
      .catch(() => {});
  }, []);

  const techSpecial = logos.filter((p) => p.partner_type === "TechSpecial");
  const tech = logos.filter((p) => p.partner_type === "tech");

  if (techSpecial.length === 0 && tech.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">

        {techSpecial.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] tracking-[.15em] uppercase font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300">
                Tech Special
              </span>
              <span className="text-xs text-white/30 uppercase tracking-wider">Специальные технические партнёры</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {techSpecial.map((p) => (
                <TiltCard key={p.id} partner={p} isLarge={true} />
              ))}
            </div>
          </div>
        )}

        {tech.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] tracking-[.15em] uppercase font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300">
                Tech
              </span>
              <span className="text-xs text-white/30 uppercase tracking-wider">Технические партнёры</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {tech.map((p) => (
                <TiltCard key={p.id} partner={p} isLarge={false} />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}