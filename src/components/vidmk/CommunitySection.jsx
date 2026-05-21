import React, { useEffect, useState } from "react";
import { Send, Globe, Mail, Phone } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function CommunitySection() {
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    base44.entities.CommunityClub.list("order", 100)
      .then(data => setClubs(data.filter(c => c.is_active)));
  }, []);

  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Закрытая встреча
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-14">
          {/* Description */}
          <div>
            <h2 className="font-display text-[clamp(28px,4vw,60px)] leading-[1] tracking-tight uppercase font-black mb-5">
              Развитие <span className="text-primary">комьюнити</span>
            </h2>
            <p className="text-base text-white/55 leading-relaxed mb-4">
              В рамках форума проходит закрытая встреча бизнесовых и отраслевых сообществ, на которой встретятся лидеры клубов, чтобы обсудить перспективные возможности партнёрств, обмена медиаресурсами и поиска общих инструментов для усиления резидентов.
            </p>
            <p className="text-sm text-white/35 leading-relaxed">
              Клубы и объединения: бизнес-клубы, индустриальные ассоциации, инвестиционные сообщества, медиаобъединения.
            </p>
          </div>

          {/* Contact card — Ираклий */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 self-start">
            <div className="text-[10px] tracking-[.16em] uppercase text-primary font-bold">
              По вопросам участия
            </div>
            <div className="flex items-center gap-4">
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/aef138fcb_image.png"
                alt="Ираклий Цезаров"
                className="w-16 h-16 rounded-full object-cover shrink-0"
              />
              <div>
                <div className="font-bold text-white text-sm">Ираклий Цезаров</div>
                <div className="text-xs text-white/45 mt-0.5">Продюсер встречи сообществ</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://t.me/IrakliCezarov"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-4 py-2 rounded-full hover:bg-white transition-colors"
              >
                <Send className="w-3.5 h-3.5" /> Telegram
              </a>
              <a
                href="mailto:MediaAlliance@vidmk.ru"
                className="inline-flex items-center gap-1.5 border border-white/20 text-white/60 text-xs px-3 py-2 rounded-full hover:border-white/40 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" /> MediaAlliance@vidmk.ru
              </a>
              <a
                href="tel:+79261654162"
                className="inline-flex items-center gap-1.5 border border-white/20 text-white/60 text-xs px-3 py-2 rounded-full hover:border-white/40 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" /> +7 926 165 4162
              </a>
            </div>
          </div>
        </div>

        {/* CTA кнопка */}
        <div className="mb-10">
          <a
            href="/community"
            className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-7 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
          >
            Подробнее о встрече →
          </a>
        </div>

        {/* Clubs grid */}
        <div className="text-[10px] tracking-[.16em] uppercase text-white/30 font-bold mb-5">
          Участники встречи
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {clubs.length === 0 && (
            <div className="col-span-5 text-white/20 text-sm py-4">Загрузка...</div>
          )}
          {clubs.map((club) => (
                <div
                  key={club.id}
                  className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 flex flex-col gap-3 hover:border-primary/30 transition-colors"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-white/5 shrink-0 flex items-center justify-center">
                   {club.leader_photo_url ? (
                     <img
                       src={club.leader_photo_url}
                       alt={club.leader_name}
                       className="w-full h-full object-cover"
                     />
                   ) : (
                     <span className="text-sm font-bold text-white/30">
                       {club.leader_name.charAt(0)}
                     </span>
                   )}
                  </div>
                  <div>
                   <div className="font-display text-[12px] font-black uppercase tracking-tight text-white leading-tight mb-0.5">
                     {club.leader_name}
                   </div>
                   {club.description && (
                     <p className="text-[11px] text-white/40 leading-relaxed line-clamp-3">
                       {club.description}
                     </p>
                   )}
                  </div>
                  <div className="mt-auto flex flex-col gap-2">
                    {club.website_url ? (
                      <a
                        href={club.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-primary font-semibold leading-tight hover:text-white transition-colors"
                      >
                        {club.club_name}
                      </a>
                    ) : (
                      <div className="text-[11px] text-primary font-semibold leading-tight">
                        {club.club_name}
                      </div>
                    )}
                  </div>
                </div>
          ))}
        </div>
      </div>
    </section>
  );
}