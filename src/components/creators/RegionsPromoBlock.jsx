import React from "react";
import { MapPin, MessageSquare, ArrowRight } from "lucide-react";

export default function RegionsPromoBlock() {
  return (
    <section className="py-16 md:py-20 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <a
          href="/regions"
          className="group block relative rounded-3xl overflow-hidden border border-white/10 hover:border-primary/40 transition-colors"
        >
          {/* Background image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/65f5647d0_generated_image.png')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 p-8 md:p-12">
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">
                <MapPin className="w-3.5 h-3.5" />
                Сообщество по всей стране
              </span>
              <h3 className="font-display text-[clamp(22px,3vw,44px)] font-black uppercase leading-[1.05] tracking-tight mb-3">
                База чатов <span className="text-primary">городов</span>
              </h3>
              <p className="text-sm text-white/55 max-w-[480px] leading-relaxed">
                Специалисты кино- и видеоиндустрии из десятков городов России. Найди профессионалов рядом, вступи в локальное комьюнити и выходи на коллаборации.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Москва", "Санкт-Петербург", "Новосибирск", "Екатеринбург", "Краснодар", "...и другие"].map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 rounded-full border border-white/15 text-xs text-white/50"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="shrink-0 flex flex-col items-start md:items-center gap-3">
              <div className="flex items-center gap-3 bg-primary text-black font-bold text-sm px-7 py-3.5 rounded-full group-hover:bg-white transition-colors">
                <MessageSquare className="w-4 h-4" />
                Найти чат города
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs text-white/30">Интерактивная карта сообществ</p>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}