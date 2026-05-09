import React from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";

export default function FinalCTA() {
  const PARTNERSHIP_OPTIONS = [
  {
    title: "Участник выставки",
    price: "от 350тыс рублей",
    features: ["Размещение стенда", "Размещение логo", "Рассылки", "Выступление в эфире студии", "Анонсы в соцсетях"]
  },
  {
    title: "Специальный партнер",
    price: "от 1.8м рублей",
    note: "точное название и набор опций обсуждается",
    features: [
    "Все выше +",
    "Нейминг зала",
    "Интеграция в вечеринку",
    "Интеграция в программу",
    "Логo на бейдже и ланъярде",
    "Стенд большего размера",
    "Включение в пресс-релиз",
    "Закрытая встреча с лидерами рынка"]

  },
  {
    title: "Генеральный партнер",
    price: "от 5.5м рублей",
    features: [
    "Все выше +",
    "Брендинг на всех материалах и главной странице",
    "Прямой доступ к аудитории",
    "Специальные зоны на площадке",
    "Отдельные мероприятия в рамках подготовки",
    "Много брендинга на площадке",
    "Логo в плеере трансляции"]

  }];


  const PHOTOS = [
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/51e867bdf_VidMK25_1_VZG_3668.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/4bb6781c4_VidMK25_1_VZG_3674.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/20b8a58a6_VidMK25_1_VZG_3717.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b9c4b90fb_VidMK25_1_VZG_4165.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/4a3ad9054_VidMK25_1_VZG_4911.jpg",
  ];

  return (
    <section className="py-20 md:py-28 bg-primary text-black overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">

        {/* Hero header: text left + big photo right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-14">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-black font-semibold mb-5">
                <span className="w-8 h-px bg-black" />Варианты участия
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">Интеграция в форум</h2>
              <p className="text-black/70 text-base leading-relaxed max-w-[480px]">
                Станьте частью крупнейшего видеомаркетингового форума России. Прямой контакт с аудиторией маркетинг-директоров, продакшн-студий и блогеров.
              </p>
            </div>
            {/* 2 small photos bottom */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={PHOTOS[1]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={PHOTOS[2]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
          {/* Big photo */}
          <div className="rounded-3xl overflow-hidden min-h-[380px]">
            <img src={PHOTOS[0]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        {/* Partnership cards with photo background */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {PARTNERSHIP_OPTIONS.map((option, idx) =>
          <div key={idx} className="relative rounded-2xl overflow-hidden min-h-[420px] flex flex-col justify-end group">
              {/* photo bg */}
              <img
                src={PHOTOS[idx + 2] || PHOTOS[idx]}
                alt=""
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
              {/* content */}
              <div className="relative z-10 p-7 text-white">
                <div className="text-[10px] tracking-[.2em] uppercase text-primary font-bold mb-2">{option.price}</div>
                <h3 className="font-display text-xl font-black uppercase tracking-tight mb-4 leading-tight">{option.title}</h3>
                {option.note && <p className="text-xs text-white/50 mb-3">{option.note}</p>}
                <ul className="space-y-1.5 text-sm text-white/75">
                  {option.features.map((f, i) =>
                <li key={i} className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5 shrink-0">→</span>
                      <span>{f}</span>
                    </li>
                )}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="bg-black/10 border border-black/20 rounded-2xl p-8 md:p-12">
          <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-8">
            Свяжитесь с нами
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <MessageCircle className="w-5 h-5 text-black shrink-0 mt-1" />
              <div>
                <p className="text-xs text-black/60 uppercase tracking-wider mb-1">Telegram</p>
                <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="font-bold text-black hover:underline">@annya_yana</a>
                <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="text-sm text-black/70 mt-0.5 hover:underline block">Анна Соколова</a>
                <p className="text-xs text-black/50">работа с партнерами</p>
                <a href="tel:+79226777878" className="text-sm font-bold text-black hover:underline block mt-1">+7 922 677-78-78</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MessageCircle className="w-5 h-5 text-black shrink-0 mt-1" />
              <div>
                <p className="text-xs text-black/60 uppercase tracking-wider mb-1">Telegram</p>
                <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="font-bold text-black hover:underline">@VidMK_support</a>
                <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="text-sm text-black/70 mt-0.5 hover:underline block">Диана</a>
                <p className="text-xs text-black/50">поддержка</p>
              </div>
            </div>

            <a
              href="mailto:info@vidmk.ru"
              className="flex items-start gap-4 hover:text-black/70 transition-colors">
              
              <Mail className="w-5 h-5 text-black shrink-0 mt-1" />
              <div>
                <p className="text-xs text-black/60 uppercase tracking-wider mb-1">Email</p>
                <p className="font-bold text-black">info@vidmk.ru</p>
                <p className="text-xs text-black/50 mt-2">для всех вопросов</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>);

}