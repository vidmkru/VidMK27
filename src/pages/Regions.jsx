import React, { useEffect, useState, useRef, useMemo } from "react";
import { MapPin, MessageSquare, User, Send } from "lucide-react";
import { base44 } from "@/api/base44Client";
import UniversalNavbar from "../components/shared/UniversalNavbar";
import CityChats from "../components/regions/CityChats";
import Footer from "../components/vidmk/Footer";


const SECTIONS = [
  ["map", "Карта"],
  ["benefits", "Преимущества"],
];

export default function Regions() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null); // { cityName, records[] }
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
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

  // Фильтрация по поиску
  const filteredCityGroups = useMemo(() => {
    if (!searchQuery.trim()) return cityGroups;
    const query = searchQuery.toLowerCase().trim();
    return cityGroups.filter(g => g.cityName.toLowerCase().includes(query));
  }, [cityGroups, searchQuery]);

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
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-4" style={{ height: 480 }}>
                  <h4 className="font-bold uppercase tracking-wider text-xs text-white/40 mb-3">Все города ({filteredCityGroups.length})</h4>
                  {/* Поиск */}
                  <input
                    type="text"
                    placeholder="Найти город..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 mb-3 focus:outline-none focus:border-primary/40 transition-colors"
                  />
                  <div className="space-y-1 overflow-y-auto" style={{ maxHeight: 'calc(480px - 100px)' }}>
                    {filteredCityGroups.length === 0 && searchQuery.trim() ? (
                      <p className="text-xs text-white/40 text-center py-4">Города не найдены</p>
                    ) : (
                      filteredCityGroups.map((group) => (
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
                    ))
                    )}
                    </div>
                    </div>
              </div>

              {/* Информация о выбранном городе — под картой */}
              {selectedCity ? (
                <div className="bg-[#0a0a0a] border border-primary/40 rounded-2xl p-6 lg:w-3/4">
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
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 text-center lg:w-3/4">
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
          <p className="text-base text-white/50 max-w-[600px] mx-auto mb-6">
            Напишите администратору чата вашего города или свяжитесь с координатором проекта
          </p>
          
          {/* Гриша - админ */}
          <div className="bg-gradient-to-b from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 max-w-[360px] mx-auto mb-8 backdrop-blur-sm hover:border-white/30 transition-colors">
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                <img src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ffbf04bd3_image.png" alt="Григорий Назаров" className="w-full h-full object-cover" />
              </div>
              <div className="text-center">
                <p className="font-bold text-white text-lg">Григорий Назаров</p>
                <p className="text-xs text-primary uppercase tracking-widest font-semibold mt-1">Координатор проекта</p>
              </div>
              <a
                href="https://t.me/thanksshift"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-black font-bold text-xs px-5 py-2.5 rounded-full hover:bg-yellow-300 transition-colors mt-1 uppercase tracking-wide"
              >
                <Send className="w-3.5 h-3.5" /> Написать
              </a>
            </div>
          </div>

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

      <Footer
        pageDescription="База городских чатов и сообществ специалистов кино- и видеоиндустрии по всей России."
        pageLinks={[
          { label: "Карта городов", href: "/regions#map" },
          { label: "Найти свой город", href: "/regions#map" },
          { label: "Зачем это нужно", href: "/regions#benefits" },
          { label: "Написать координатору", href: "https://t.me/thanksshift" },
          { label: "Форум VidMK26", href: "/creators" },
        ]}
      />
    </div>
  );
}