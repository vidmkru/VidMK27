import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const ITEMS = [
  { tag: "Продакшн", num: "01", h: "Одинаковый ролик: 50k в одной студии и 500k в другой", p: "Ценообразование в продакшне непрозрачно — непонятно, за что платишь и как сравнивать подрядчиков." },
  { tag: "Нейросети", num: "02", h: "AI-видео: хайп есть, непонятно куда бежать", p: "Все говорят про нейросети, но никто не объясняет внутрянку." },
  { tag: "Продакшн", num: "03", h: "Подрядчики срывают сроки и смету", p: "Каждый продакшн — новая лотерея. Нужно найти проверенных партнёров." },
  { tag: "Короткие форматы", num: "04", h: "Reels и Shorts не «взлетают»", p: "Команда снимает по шаблонам 2023 года. Охваты падают, нужна новая механика." },
  { tag: "Стратегия", num: "05", h: "Видеомаркетинг — белое пятно", p: "Десятки форматов, площадок, технологий и юридических нюансов." },
  { tag: "Управление", num: "06", h: "Приходится углубляться в детали, чтобы получилось", p: "Без системы и опытной команды каждый проект требует ручного контроля — иначе результат непредсказуем." },
];

export default function Pains2() {
  const [open, setOpen] = useState(null);

  return (
    <section id="pains2" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px] mb-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Боли бизнеса
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-4">
            О чём <span className="text-primary">молчат</span> бренды.
          </h2>
          <p className="text-base text-white/55 leading-relaxed">
            Мы собрали шесть ключевых болей, которые слышим от маркетинг-директоров каждый квартал.
          </p>
        </div>

        <div className="border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/10">
          {ITEMS.map((item) => (
            <button
              key={item.num}
              onClick={() => setOpen(open === item.num ? null : item.num)}
              className="w-full text-left px-6 py-5 flex items-center gap-5 hover:bg-white/5 transition-colors group"
            >
              <span className="font-display text-2xl text-primary/30 font-black group-hover:text-primary transition-colors w-10 shrink-0">{item.num}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-display text-base uppercase font-bold tracking-tight leading-tight">{item.h}</h3>
                  <span className="text-[10px] tracking-[.15em] uppercase text-white/35 px-2 py-0.5 border border-white/15 rounded-full shrink-0">{item.tag}</span>
                </div>
                {open === item.num && (
                  <p className="text-sm text-white/55 leading-relaxed mt-2">{item.p}</p>
                )}
              </div>
              <ChevronDown className={`w-4 h-4 text-white/30 shrink-0 transition-transform ${open === item.num ? "rotate-180" : ""}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}