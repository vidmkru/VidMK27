import React from "react";

const COMPANIES = [
  "Сбер", "Газпром", "Яндекс", "VK", "Тинькофф",
  "Ростелеком", "МТС", "Билайн", "Мегафон", "Авито",
  "Wildberries", "Ozon", "Lamoda", "Самокат", "Додо Пицца",
  "Лента", "X5 Group", "Магнит", "Аэрофлот", "РЖД",
  "Норильский никель", "Лукойл", "Роснефть", "Сибур", "Росатом",
  "Альфа-Банк", "ВТБ", "Открытие", "Совкомбанк", "Россельхозбанк",
  "1С", "Касперский", "HeadHunter", "2ГИС", "Ivi",
  "Кинопоиск", "START", "More.tv", "СТС Медиа", "НТВ",
  "Первый канал", "Россия 1", "ТНТ", "ТВ-3", "Пятница!",
];

export default function Partners() {
  const col1 = COMPANIES.slice(0, 15);
  const col2 = COMPANIES.slice(15, 30);
  const col3 = COMPANIES.slice(30);

  return (
    <section id="partners" className="py-20 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px] mb-12">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Партнёры
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
            Эти компании <span className="text-primary">уже с нами</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-0">
          {[col1, col2, col3].map((col, ci) => (
            <ul key={ci} className="flex flex-col border-t border-white/10">
              {col.map((name) => (
                <li key={name} className="py-3.5 border-b border-white/10 text-[15px] font-text text-white/75 hover:text-primary transition-colors cursor-default">
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}