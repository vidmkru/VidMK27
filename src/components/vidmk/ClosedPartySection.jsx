import React from "react";
import { MapPin, Clock, Ticket } from "lucide-react";

export default function ClosedPartySection() {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] flex items-center bg-black overflow-hidden rounded-3xl mx-5 md:mx-10 my-20 md:my-28">
      {/* Фон фото */}
      <div
        className="absolute inset-0 rounded-3xl"
        style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/de5e30fdb_nix-185_resized.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%"
        }}
      />
      {/* Оверлей */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-black/20 rounded-3xl" />
      
      {/* Контент */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 w-full">
        {/* Правый верхний угол - список */}
        <div className="absolute top-6 md:top-10 right-5 md:right-10 max-w-xs bg-black/60 backdrop-blur rounded-xl p-4 md:p-6 border border-white/10">
          <ul className="text-sm text-white/70 space-y-2">
            <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span> Барбекю формат</li>
            <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span> Вкусная еда</li>
            <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span> Разные напитки</li>
            <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span> Негромкая музыка</li>
            <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span> Все для общения</li>
            <li className="flex items-start gap-2"><span className="text-primary font-bold">•</span> Спикеры и партнеры форума</li>
            <li className="flex items-start gap-2 font-bold text-white"><span className="text-primary font-bold">•</span> 500 гостей эксклюзивно</li>
          </ul>
        </div>

        <div className="max-w-[600px]">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />ЭКСКЛЮЗИВ
            </span>
              <h2 className="font-display text-[clamp(28px,3.5vw,48px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
                Закрытая вечеринка<br />со спикерами
              </h2>
            </div>

            <div className="space-y-5">
              {/* Время и место */}
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <p className="text-lg font-bold text-white">29 мая • 20:00 • 1 день</p>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="https://yandex.ru/maps/-/CPwkZR~Z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-bold text-primary hover:text-white transition-colors"
                >
                  New Media
                </a>
              </div>

              {/* Вход по приглашениям */}
              <p className="text-sm text-white/70">
                <span className="text-primary font-semibold">Вход по пригласительным</span>
              </p>
            </div>

            {/* Кнопка */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/creators#price"
                className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-7 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
              >
                <Ticket className="w-4 h-4" />
                Докупить опцию
              </a>
            </div>
        </div>
      </div>
    </section>
  );
}