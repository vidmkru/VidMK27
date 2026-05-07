import React from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";

export default function FinalCTA() {
  const PARTNERSHIP_OPTIONS = [
    {
      title: "Участник выставки",
      price: "от 350тыс рублей",
      features: ["Размещение стенда", "Размещение логo", "Рассылки", "Выступление в эфире студии", "Анонсы в соцсетях"],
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
        "Закрытый ланч из партнеров под ваш запрос",
      ],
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
        "Логo в плеере трансляции",
      ],
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="mb-14">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Варианты участия
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-2">
            Бренду нужно <span className="text-primary">место на форуме.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {PARTNERSHIP_OPTIONS.map((option, idx) => (
            <div key={idx} className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-2">{option.title}</h3>
              <div className="text-primary font-bold text-lg mb-4">{option.price}</div>
              {option.note && <p className="text-xs text-white/50 mb-4">{option.note}</p>}
              <ul className="space-y-2 text-sm text-white/70">
                {option.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border border-white/10 rounded-2xl p-8 md:p-12">
          <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-8">
            Свяжитесь с нами
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a
              href="tel:+79226777878"
              className="flex items-start gap-4 hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Телефон</p>
                <p className="font-bold text-white">+7 922 677-78-78</p>
                <p className="text-sm text-white/55">Анна Соколова</p>
                <p className="text-xs text-white/40">работа с партнерами</p>
              </div>
            </a>

            <a
              href="https://t.me/annya_yana"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Telegram</p>
                <p className="font-bold text-white">@annya_yana</p>
                <p className="text-xs text-white/40 mt-2">Анна Соколова</p>
              </div>
            </a>

            <a
              href="mailto:brands@vidmk.ru"
              className="flex items-start gap-4 hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Email</p>
                <p className="font-bold text-white">brands@vidmk.ru</p>
                <p className="text-xs text-white/40 mt-2">для всех вопросов</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}