import React, { useState } from "react";
import { Mail, Send, Star } from "lucide-react";

const OPTIONS = [
  {
    id: "standard",
    label: "Стандартная",
    price: "350 000 ₽",
    badge: "Популярный выбор",
    features: [
      "Упоминание в 3 постах в Telegram-канале (45 000+ подписчиков)",
      "Логотип на сайте vidmk.ru в разделе партнёров",
      "Логотип на экранах форума",
      "1 рекламная интеграция в рассылке (60 000 база)",
      "Стенд в зоне Tech Expo (6 м²)",
      "2 билета PRO в подарок",
      "Упоминание со сцены на открытии",
    ],
  },
  {
    id: "extended",
    label: "Расширенная",
    price: "550 000 ₽",
    badge: "Максимальный охват",
    features: [
      "Всё из стандартной интеграции",
      "Именной зал или трек — ваш бренд на весь день",
      "5 рекламных постов в Telegram + VK",
      "Интеграция в видеозаписи всех лекций (6 месяцев доступа у участников)",
      "Стенд в зоне Tech Expo (15 м²) + брендирование",
      "Спикер от вашей компании в программе форума",
      "5 билетов PRO в подарок",
      "Интервью в VidMK Media",
      "Именной нетворкинг-слот B2B Match Zone",
    ],
  },
];

export default function PartnerIntegration() {
  const [selected, setSelected] = useState("extended");

  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Партнёрская реклама
        </span>
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
          Рекламная <span className="text-primary">интеграция</span> партнёра.
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[650px] leading-relaxed">
          3 000+ профессионалов индустрии в одном месте. Ваш бренд — перед лицами, принимающими решения о бюджетах на контент и продакшн.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {OPTIONS.map((opt) => (
            <div
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`cursor-pointer rounded-2xl p-7 border-2 transition-all ${
                selected === opt.id
                  ? "border-primary bg-primary/5"
                  : "border-white/15 bg-[#0a0a0a] hover:border-white/30"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <div className="text-[10px] tracking-[.15em] uppercase text-white/40 font-bold mb-1">{opt.label}</div>
                  <div className="font-display text-3xl font-black text-primary leading-none">{opt.price}</div>
                </div>
                <span className={`text-[10px] tracking-[.12em] uppercase px-3 py-1.5 rounded-full font-bold whitespace-nowrap ${
                  selected === opt.id ? "bg-primary text-black" : "border border-primary/30 text-primary"
                }`}>
                  {opt.badge}
                </span>
              </div>
              <ul className="space-y-2">
                {opt.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/65">
                    <Star className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-display text-base font-bold uppercase tracking-tight mb-1">Анна Титова</div>
            <div className="text-sm text-white/45 mb-3">Партнёрские интеграции</div>
            <div className="flex flex-wrap gap-2">
              <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-4 py-2 rounded-full hover:bg-white transition-colors">
                <Send className="w-3.5 h-3.5" /> Telegram
              </a>
              <span className="inline-flex items-center gap-1.5 border border-white/20 text-white/50 text-xs px-3 py-2 rounded-full">
                <Mail className="w-3.5 h-3.5" /> partners@vidmk.ru
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/20 text-white/50 text-xs px-3 py-2 rounded-full">
                +7 922 677-78-78
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer"
              className="bg-primary text-black font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              Оставить заявку
            </a>
            <a href="https://vidmk.ru/mediakit" target="_blank" rel="noopener noreferrer"
              className="border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
              Скачать медиа-кит
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}