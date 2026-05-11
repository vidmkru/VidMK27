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
      className={`flex items-center justify-center p-5 rounded-xl bg-white cursor-pointer ${isLarge ? "min-h-[144px]" : "min-h-[72px]"}`}
      style={{ transition: "transform 0.15s ease", willChange: "transform" }}
    >
      {partner.logo_url ? (
        <img src={partner.logo_url} alt={partner.name} className={`${isLarge ? "h-20" : "h-14"} max-w-[150px] object-contain`} />
      ) : (
        <span className="text-black font-bold text-sm text-center leading-tight">{partner.name}</span>
      )}
    </div>
  );

  return partner.website_url ? (
    <a href={partner.website_url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : inner;
}

function PartnerGroup({ title, badge, partners, badgeColor, isLarge }) {
  if (partners.length === 0) return null;
  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-[10px] tracking-[.15em] uppercase font-bold px-2.5 py-1 rounded-full ${badgeColor}`}>
          {badge}
        </span>
        <span className="text-xs text-white/30 uppercase tracking-wider">{title}</span>
      </div>
      <div className={isLarge ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3" : "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"}>
        {partners.map((p) => (
          <TiltCard key={p.id} partner={p} isLarge={isLarge} />
        ))}
      </div>
    </div>
  );
}

export default function ExpoPartnersGrid() {
  const [logos, setLogos] = useState([]);

  useEffect(() => {
    base44.entities.Logo.filter({ is_active: true }, "order", 100)
      .then(setLogos)
      .catch(() => {});
  }, []);

  if (logos.length === 0) return null;

  const expo = logos.filter((p) => p.partner_type === "expo");
  const tech = logos.filter((p) => p.partner_type === "tech");
  const special = logos.filter((p) => p.partner_type === "special");
  const general = logos.filter((p) => p.partner_type === "general" || !p.partner_type);
  const info = logos.filter((p) => p.partner_type === "info");
  const media = logos.filter((p) => p.partner_type === "media");

  return (
    <div>
      <PartnerGroup
        title="Технические партнёры"
        badge="Tech"
        badgeColor="bg-blue-500/20 text-blue-300"
        partners={tech}
      />
      <PartnerGroup
        title="Специальные партнёры"
        badge="Special"
        badgeColor="bg-[#7c3aed]/20 text-[#c4b5fd]"
        partners={special}
        isLarge={true}
      />
      <PartnerGroup
        title="Участники выставки"
        badge="Expo"
        badgeColor="bg-primary/20 text-primary"
        partners={expo}
      />
      <PartnerGroup
        title="Партнёры"
        badge="General"
        badgeColor="bg-gray-500/20 text-gray-300"
        partners={general}
      />
      <PartnerGroup
        title="Информационные партнёры"
        badge="Info"
        badgeColor="bg-cyan-500/20 text-cyan-300"
        partners={info}
      />
      <PartnerGroup
        title="Медиапартнёры"
        badge="Media"
        badgeColor="bg-pink-500/20 text-pink-300"
        partners={media}
      />
    </div>
  );
}