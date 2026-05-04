import React from "react";

const ITEMS = [
  { tag: "Продакшн", num: "01", h: "Не понимаете, за что платите", p: "Одинаковый ролик стоит 50k в одной студии и 500k в другой. Ценообразование непрозрачно." },
  { tag: "Нейросети", num: "02", h: "AI-видео: хайп есть, непонятно куда бежать", p: "Все говорят про нейросети, но никто не объясняет внутрянку." },
  { tag: "Продакшн", num: "03", h: "Подрядчики срывают сроки и смету", p: "Каждый продакшн — новая лотерея. Нужно найти проверенных партнёров." },
  { tag: "Короткие форматы", num: "04", h: "Reels и Shorts не «взлетают»", p: "Команда снимает по шаблонам 2023 года. Охваты падают, нужна новая механика." },
  { tag: "Стратегия", num: "05", h: "Видеомаркетинг — белое пятно", p: "Десятки форматов, площадок, технологий и юридических нюансов." },
  { tag: "Нетворкинг", num: "06", h: "Нет прямого выхода на продакшны", p: "Информация о ценах и возможностях студий — за стеной из посредников." },
];

export default function Pains2() {
  return (
    <section id="pains2" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />02 / Боли бизнеса
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            О чём <span className="text-primary">молчат</span> бренды.
          </h2>
          <p className="text-lg text-white/55 leading-relaxed max-w-[720px]">
            Мы собрали шесть ключевых болей, которые слышим от маркетинг-директоров каждый квартал.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden mt-14">
          {ITEMS.map((item) => (
            <div key={item.num} className="bg-[#0a0a0a] p-8 md:p-10 flex flex-col gap-4 min-h-[280px] relative overflow-hidden hover:bg-[#111] transition-colors group">
              <span className="absolute top-5 right-5 text-[10px] tracking-[.15em] uppercase text-white/35 px-2.5 py-1 border border-white/20 rounded-full">{item.tag}</span>
              <span className="font-display text-[42px] text-primary opacity-20 font-black group-hover:opacity-100 transition-opacity">{item.num}</span>
              <h3 className="font-display text-lg uppercase leading-tight font-bold tracking-tight">{item.h}</h3>
              <p className="text-[15px] text-white/55 leading-relaxed">{item.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}