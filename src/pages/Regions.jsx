import React, { useEffect, useState } from "react";
import { MapPin, MessageSquare, User } from "lucide-react";
import { base44 } from "@/api/base44Client";

// Простая SVG карта России с регионами и возможностью кликать на них
const RussiaMap = ({ cities, onCityClick, selectedCity }) => {
  return (
    <div className="w-full aspect-video bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden relative">
      <svg
        viewBox="0 0 1200 700"
        className="w-full h-full"
        style={{ backgroundColor: "#050505" }}
      >
        {/* Фон карты */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.05" />
          </pattern>
        </defs>
        <rect width="1200" height="700" fill="url(#grid)" />

        {/* Границы регионов (упрощённо) */}
        <g stroke="#ffffff" strokeWidth="1" opacity="0.1" fill="none">
          {/* Примеры границ основных регионов */}
          <circle cx="200" cy="200" r="80" fill="#ffffff" opacity="0.02" />
          <circle cx="600" cy="250" r="120" fill="#ffffff" opacity="0.02" />
          <circle cx="950" cy="300" r="100" fill="#ffffff" opacity="0.02" />
          <circle cx="150" cy="500" r="90" fill="#ffffff" opacity="0.02" />
          <circle cx="500" cy="500" r="110" fill="#ffffff" opacity="0.02" />
          <circle cx="850" cy="450" r="85" fill="#ffffff" opacity="0.02" />
        </g>

        {/* Города */}
        {cities.map((city) => (
          <g
            key={city.id}
            onClick={() => onCityClick(city)}
            style={{ cursor: "pointer" }}
          >
            {/* Ореол при выборе */}
            {selectedCity?.id === city.id && (
              <circle
                cx={city.longitude}
                cy={city.latitude}
                r="25"
                fill="#f9d148"
                opacity="0.1"
              />
            )}
            {/* Основной круг города */}
            <circle
              cx={city.longitude}
              cy={city.latitude}
              r="12"
              fill={selectedCity?.id === city.id ? "#f9d148" : "#ffffff"}
              opacity={selectedCity?.id === city.id ? 1 : 0.7}
              className="hover:opacity-100 transition-all"
            />
            {/* Точка в центре */}
            <circle
              cx={city.longitude}
              cy={city.latitude}
              r="5"
              fill={selectedCity?.id === city.id ? "#000000" : "#050505"}
            />
            {/* Название города при наведении */}
            <title>{city.name}</title>
          </g>
        ))}
      </svg>

      {/* Легенда */}
      <div className="absolute bottom-4 left-4 text-xs text-white/50 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-white/70" />
          <span>Город</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span>Выбранный</span>
        </div>
      </div>
    </div>
  );
};

export default function Regions() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.City.filter({ is_active: true }, "name", 100)
      .then(setCities)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-text">
      {/* HERO */}
      <section className="relative min-h-[60vh] flex flex-col justify-center py-24 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9ecd9b1f_IMG_0443.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top"
        }} />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute w-[700px] h-[700px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 w-full text-center">
          <a href="/creators">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
              alt="VidMK26"
              className="h-12 md:h-16 w-auto mx-auto mb-8"
            />
          </a>

          <h1 className="font-display text-[clamp(32px,5.5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-4">
            База чатов <span className="text-primary">городов</span>
          </h1>
          <p className="font-display text-[clamp(16px,2vw,26px)] text-white/60 text-center mb-6 font-bold uppercase tracking-tight">
            Сообщество специалистов по всей стране
          </p>
          <p className="text-base text-white/50 max-w-[700px] mx-auto text-center leading-relaxed">
            В рамках нашего форума мы выстраиваем сильное сообщество специалистов кино- и видеоиндустрии по всей стране и за её пределами.
          </p>
        </div>
      </section>

      {/* КАРТА */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Интерактивная карта
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-10">
            Найди свой <span className="text-primary">город</span>
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Карта */}
              <div className="lg:col-span-2">
                <RussiaMap
                  cities={cities}
                  onCityClick={setSelectedCity}
                  selectedCity={selectedCity}
                />
              </div>

              {/* Информация о выбранном городе */}
              <div className="flex flex-col gap-4">
                {selectedCity ? (
                  <>
                    <div className="bg-[#0a0a0a] border border-primary/40 rounded-2xl p-6">
                      <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-4">
                        {selectedCity.name}
                      </h3>

                      {selectedCity.admin_name && (
                        <div className="mb-4 pb-4 border-b border-white/10">
                          <p className="text-xs uppercase tracking-wider text-white/40 mb-1">Администратор</p>
                          <p className="font-bold text-white/90">{selectedCity.admin_name}</p>
                        </div>
                      )}

                      {selectedCity.chat_url && (
                        <a
                          href={selectedCity.chat_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors mb-3 w-full justify-center"
                        >
                          <MessageSquare className="w-4 h-4" /> Перейти в чат
                        </a>
                      )}

                      {selectedCity.admin_contact && (
                        <div className="text-xs text-white/50 break-all">
                          {selectedCity.admin_contact}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 text-center">
                    <MapPin className="w-8 h-8 text-white/30 mx-auto mb-3" />
                    <p className="text-sm text-white/50">
                      Нажмите на город на карте, чтобы узнать больше информации
                    </p>
                  </div>
                )}

                {/* Список всех городов */}
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6">
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-4">Все города ({cities.length})</h4>
                  <div className="space-y-2 max-h-[400px] overflow-y-auto">
                    {cities.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => setSelectedCity(city)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                          selectedCity?.id === city.id
                            ? "bg-primary text-black font-bold"
                            : "text-white/70 hover:bg-white/10"
                        }`}
                      >
                        {city.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Зачем это <span className="text-primary">нужно</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: User, title: "Найти специалистов", desc: "Быстро находить специалистов в любом городе" },
              { icon: MessageSquare, title: "Локальные комьюнити", desc: "Собирать сильные локальные сообщества" },
              { icon: MapPin, title: "Коллаборации", desc: "Устраивать офлайн-встречи и коллаборации" }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-black border border-white/10 rounded-2xl p-6 hover:border-primary/40 transition-colors">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-bold uppercase tracking-wider text-sm mb-2">{item.title}</h3>
                  <p className="text-sm text-white/55">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
            Хочешь попасть в <span className="text-primary">список?</span>
          </h2>
          <p className="text-base text-white/50 max-w-[600px] mx-auto mb-10">
            Напишите администратору чата вашего города или свяжитесь с координатором проекта
          </p>
          <a
            href="https://t.me/thanksshift"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> Написать в Telegram
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black pt-14 pb-8 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <div>
              <a href="/creators">
                <img
                  src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
                  alt="VidMK26"
                  className="h-8 w-auto mb-4"
                />
              </a>
              <p className="text-sm text-white/55 mb-4 leading-relaxed max-w-[400px]">
                Глобальное сообщество специалистов кино- и видеоиндустрии по всей России.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs tracking-[.14em] uppercase text-white/35 font-semibold mb-3">Навигация</h4>
                <a href="/creators" className="block text-sm text-white/50 py-1 hover:text-primary transition-colors">VidMK26</a>
                <a href="/investzal" className="block text-sm text-white/50 py-1 hover:text-primary transition-colors">Инвест-зал</a>
                <a href="/regions" className="block text-sm text-white/50 py-1 hover:text-primary transition-colors">Регионы</a>
              </div>
              <div>
                <h4 className="text-xs tracking-[.14em] uppercase text-white/35 font-semibold mb-3">Контакты</h4>
                <a href="https://t.me/thanksshift" className="block text-sm text-white/50 py-1 hover:text-primary transition-colors">Координатор</a>
                <a href="mailto:info@vidmk.ru" className="block text-sm text-white/50 py-1 hover:text-primary transition-colors">Email</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-wrap justify-between text-white/35 text-xs gap-3">
            <span>© 2026 VidMK. Все права защищены.</span>
            <span>База городских чатов и сообществ</span>
          </div>
        </div>
      </footer>
    </div>
  );
}