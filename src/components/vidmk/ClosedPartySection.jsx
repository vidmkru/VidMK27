import React from "react";
import { MapPin, Clock, Ticket } from "lucide-react";

export default function ClosedPartySection() {
  return (
    <section className="py-20 md:py-28 bg-black relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Левая часть - текст и кнопки */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />После форума
              </span>
              <h2 className="font-display text-[clamp(28px,3.5vw,48px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
                Закрытая<br />вечеринка<br />со спикерами
              </h2>
            </div>

            <div className="space-y-5">
              {/* Время и место */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-white/50 mb-1">Дата и время</p>
                  <p className="text-lg font-bold text-white">29 мая • 20:00</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-white/50 mb-1">Локация</p>
                  <a
                    href="https://yandex.ru/maps/-/CPwkZR~Z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-primary hover:text-white transition-colors"
                  >
                    New Media
                  </a>
                </div>
              </div>

              {/* Вход по приглашениям */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-sm text-white/70 leading-relaxed">
                  <span className="text-primary font-semibold">Вход по пригласительным</span> для участников форума
                </p>
              </div>
            </div>

            {/* Кнопка */}
            <div className="mt-8">
              <a
                href="/creators#price"
                className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-7 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
              >
                <Ticket className="w-4 h-4" />
                Докупить опцию
              </a>
            </div>
          </div>

          {/* Правая часть - картинка с кропом */}
          <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/de5e30fdb_nix-185_resized.jpg"
              alt="Закрытая вечеринка со спикерами"
              className="w-full h-full object-cover"
              style={{ objectPosition: "center 30%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
          </div>
        </div>
      </div>
    </section>
  );
}