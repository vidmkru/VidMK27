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
        {/* Правый верхний угол - список (скрыто на мобайле) */}
        <div className="hidden md:block absolute top-8 md:top-12 right-6 md:right-12 max-w-sm text-right">
          <div className="space-y-2.5">
            <p className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-4">Что вас ждёт</p>
            <p className="text-sm text-white/80 leading-relaxed">Барбекю формат</p>
            <p className="text-sm text-white/80 leading-relaxed">Вкусная еда</p>
            <p className="text-sm text-white/80 leading-relaxed">Разные напитки</p>
            <p className="text-sm text-white/80 leading-relaxed">Негромкая музыка</p>
            <p className="text-sm text-white/80 leading-relaxed">Все для общения</p>
            <p className="text-sm text-white/80 leading-relaxed">Спикеры и партнеры форума</p>
            <p className="text-sm font-bold text-white mt-3 pt-3 border-t border-white/10">500 гостей эксклюзивно</p>
          </div>
        </div>

        <div className="max-w-[600px] md:max-w-[600px]">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />ЭКСКЛЮЗИВ
            </span>
              <h2 className="font-display text-[clamp(28px,3.5vw,48px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
                Закрытая вечеринка<br />со спикерами
              </h2>
            </div>

            {/* Опции на мобайле */}
            <div className="md:hidden space-y-1.5 mb-6">
              <p className="text-xs tracking-[.18em] uppercase text-primary font-semibold mb-3">Что вас ждёт</p>
              <p className="text-sm text-white/80">Барбекю формат</p>
              <p className="text-sm text-white/80">Вкусная еда</p>
              <p className="text-sm text-white/80">Разные напитки</p>
              <p className="text-sm text-white/80">Негромкая музыка</p>
              <p className="text-sm text-white/80">Все для общения</p>
              <p className="text-sm text-white/80">Спикеры и партнеры форума</p>
              <p className="text-sm font-bold text-white mt-2 pt-2 border-t border-white/10">500 гостей эксклюзивно</p>
            </div>

            <div className="space-y-3">
              {/* Время, место и дни */}
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <p className="text-base md:text-lg font-bold text-white">29 мая • 20:00 • 1 день</p>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="https://yandex.ru/maps/-/CPwkZR~Z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base md:text-lg font-bold text-primary hover:text-white transition-colors"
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
            <div className="mt-6 md:mt-8 flex flex-col gap-2">
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-7 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <Ticket className="w-4 h-4" />
                  Докупить опцию
                </a>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">
                Входит в билет <span className="text-white/80 font-semibold">VIP</span>. В билетах <span className="text-white/80 font-semibold">Standart</span> и <span className="text-white/80 font-semibold">PRO</span> можно докупить за <span className="text-primary font-semibold">4 500 ₽</span>
              </p>
            </div>
        </div>
      </div>
    </section>
  );
}