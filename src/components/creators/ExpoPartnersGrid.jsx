import React, { useEffect, useState, useRef } from "react";
import { base44 } from "@/api/base44Client";

function TiltCard({ partner }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  const content = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex items-center justify-center p-5 rounded-xl bg-white border border-white/10 cursor-pointer"
      style={{ transition: "transform 0.15s ease", willChange: "transform" }}
    >
      {partner.logo_url ? (
        <img
          src={partner.logo_url}
          alt={partner.name}
          className="h-10 max-w-[140px] object-contain"
        />
      ) : (
        <span className="text-black font-bold text-sm text-center">{partner.name}</span>
      )}
    </div>
  );

  if (partner.website_url) {
    return (
      <a href={partner.website_url} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return content;
}

export default function ExpoPartnersGrid() {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    base44.entities.ExhibitionPartner.filter({ is_active: true, partner_type: "expo" }, "order", 50)
      .then(setPartners)
      .catch(() => {});
  }, []);

  if (partners.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="text-xs tracking-[.15em] uppercase text-white/30 font-semibold mb-4">
        Участники выставки
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {partners.map((p) => (
          <TiltCard key={p.id} partner={p} />
        ))}
      </div>
    </div>
  );
}