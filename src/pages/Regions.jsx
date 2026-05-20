import React, { useEffect, useState, useRef, useMemo } from "react";
import { MapPin, MessageSquare, User, Send } from "lucide-react";
import { base44 } from "@/api/base44Client";
import UniversalNavbar from "../components/shared/UniversalNavbar";
import CityChats from "../components/regions/CityChats";


const SECTIONS = [
  ["map", "Карта"],
  ["benefits", "Преимущества"],
];

export default function Regions() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null); // { cityName, records[] }
  const [loading, setLoading] = useState(true);
  const mapRef = useRef(null);
  const ymapsRef = useRef(null);
  const markersRef = useRef([]);
  const cityGroupsRef = useRef([]);

  // Группируем записи City по полю city (чистое название)
  const cityGroups = useMemo(() => {
    const map = {};
    cities.forEach((c) => {
      const key = c.city || c.name;
      if (!map[key]) map[key] = { cityName: key, records: [] };
      map[key].records.push(c);
    });
    const result = Object.values(map).sort((a, b) => a.cityName.localeCompare(b.cityName, "ru"));
    cityGroupsRef.current = result;
    return result;
  }, [cities]);

  useEffect(() => {
    base44.entities.City.filter({ is_active: true }, "name", 100)
      .then(setCities)
      .finally(() => setLoading(false));
  }, []);

  // Загружаем Яндекс Карты после получения городов
  useEffect(() => {
    if (loading || cities.length === 0) return;

    base44.functions.invoke("getYandexMapsKey", {}).then(({ data }) => {
      const apiKey = data.apiKey;
      if (!apiKey || window.ymaps) {
        initMap();
        return;
      }
      const script = document.createElement("script");
      script.src = `https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU&theme=dark`;
      script.onload = () => window.ymaps.ready(initMap);
      document.head.appendChild(script);
    });
  }, [loading, cities]);

  function initMap() {
    if (!window.ymaps || !mapRef.current) return;
    const map = new window.ymaps.Map(mapRef.current, {
      center: [62, 95],
      zoom: 3,
      controls: ["zoomControl"],
    }, {
      suppressMapOpenBlock: true,
    });
    ymapsRef.current = map;

    cities.forEach((city) => {
      const cityName = city.city || city.name;
      const placemark = new window.ymaps.Placemark(
        [city.latitude, city.longitude],
        { balloonContent: cityName, hintContent: cityName },
        { preset: "islands#yellowCircleDotIcon" }
      );
      placemark.events.add("click", () => {
        const key = city.city || city.name;
        const group = cityGroupsRef.current.find(g => g.cityName === key);
        if (group) setSelectedCity(group);
      });
      map.geoObjects.add(placemark);
      markersRef.current.push({ city, placemark });
    });
  }

  return (
    <div className="min-h-screen bg-black text-white font-text">
      <UniversalNavbar sections={SECTIONS} />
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
      <section id="map" className="py-20 md:py-28 bg-black">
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
            <div className="flex flex-col gap-8">
              {/* Карта + список городов */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Карта */}
                <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-white/10" style={{ height: 480 }}>
                  <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
                </div>

                {/* Список всех городов */}
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-4" style={{ height: 480, width: 200, minWidth: 0 }}>
                  <h4 className="font-bold uppercase tracking-wider text-xs text-white/40 mb-3">Все города ({cityGroups.length})</h4>
                  <div className="space-y-1 overflow-y-auto" style={{ maxHeight: 'calc(480px - 52px)' }}>
                    {cityGroups.map((group) => (
                      <button
                        key={group.cityName}
                        onClick={() => setSelectedCity(group)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                          selectedCity?.cityName === group.cityName
                            ? "bg-primary text-black font-bold"
                            : "text-white/70 hover:bg-white/10"
                        }`}
                      >
                        {group.cityName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Информация о выбранном городе — под картой */}
              {selectedCity ? (
                <div className="bg-[#0a0a0a] border border-primary/40 rounded-2xl p-6">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Название + администратор (берём из первой записи группы) */}
                    <div className="md:w-64 shrink-0">
                      <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-3">
                        {selectedCity.cityName}
                      </h3>
                      {(() => {
                        const rec = selectedCity.records.find(r => r.admin_name || r.admin_tg);
                        if (!rec) return null;
                        return (
                          <div>
                            <p className="text-xs uppercase tracking-wider text-white/40 mb-2">Администратор</p>
                            {rec.admin_name && (
                              <p className="font-bold text-white/90 text-sm mb-1">{rec.admin_name}</p>
                            )}
                            {rec.admin_tg && (
                              <a
                                href={`https://t.me/${rec.admin_tg.replace("@", "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-white transition-colors"
                              >
                                <Send className="w-3 h-3" />
                                {rec.admin_tg.startsWith("@") ? rec.admin_tg : `@${rec.admin_tg}`}
                              </a>
                            )}
                          </div>
                        );
                      })()}
                    </div>

                    {/* Чаты */}
                    <div className="flex-1">
                      <CityChats records={selectedCity.records} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 text-center">
                  <MapPin className="w-8 h-8 text-white/30 mx-auto mb-3" />
                  <p className="text-sm text-white/50">
                    Нажмите на город на карте или выберите из списка, чтобы увидеть чаты
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section id="benefits" className="py-20 md:py-28 bg-[#050505]">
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
      <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">

            {/* Бренд */}
            <div className="flex flex-col gap-4">
              <a href="/creators">
                <img
                  src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
                  alt="VidMK26"
                  className="h-8 w-auto"
                />
              </a>
              <p className="text-sm text-white/45 leading-relaxed">
                База городских чатов и сообществ специалистов кино- и видеоиндустрии по всей России.
              </p>
              <div className="flex flex-col gap-1 text-sm text-white/40">
                <a href="/creators" className="hover:text-primary transition-colors">VidMK26 — главная</a>
                <a href="/investzal" className="hover:text-primary transition-colors">Инвест-зал</a>
                <a href="/regions" className="hover:text-primary transition-colors">Регионы</a>
              </div>
            </div>

            {/* Пустая колонка для баланса */}
            <div />

            {/* Карточка администратора */}
            <div className="bg-black border border-white/10 rounded-2xl p-6 flex flex-col gap-5">
              <p className="text-[10px] tracking-[.16em] uppercase text-white/30 font-bold">Администратор проекта</p>
              <div className="flex items-center gap-4">
                <img
                  src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f385462bf_image.png"
                  alt="Назаров Григорий"
                  className="w-16 h-16 rounded-full object-cover object-top shrink-0 grayscale"
                />
                <div>
                  <p className="font-bold text-white text-sm leading-tight">Назаров Григорий</p>
                  <p className="text-xs text-white/45 mt-1 leading-snug">Администратор городских сообществ vidmk.ru</p>
                </div>
              </div>
              <a
                href="https://t.me/thanksshift"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-black font-bold text-xs px-5 py-2.5 rounded-full hover:bg-white transition-colors w-fit"
              >
                <Send className="w-3.5 h-3.5" /> @thanksshift
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-white/25 text-xs gap-3">
            <span>© 2026 VidMK. Все права защищены.</span>
            <span>vidmk.ru</span>
          </div>
        </div>
      </footer>
    </div>
  );
}