import React from "react";

const ITEMS = [
  { no: "01", name: "AI-генерация видео", desc: "Нейросети создают готовые ролики за минуты — новый стандарт продакшена" },
  { no: "02", name: "Вертикальный формат", desc: "Shorts, Reels и TikTok обогнали горизонтальное видео по охватам" },
  { no: "03", name: "UGC как медиастратегия", desc: "Бренды переходят от студийных съёмок к пользовательскому контенту" },
  { no: "04", name: "Shoppable Video", desc: "Прямые продажи прямо внутри видео — без перехода на сайт" },
  { no: "05", name: "Live-коммерция", desc: "Трансляции с покупкой в один клик — +280% к конверсии vs. статики" },
  { no: "06", name: "Гиперперсонализация", desc: "AI адаптирует видео под сегмент, регион и поведение пользователя" },
  { no: "07", name: "Видеоподкасты", desc: "Аудиоподкасты умирают — побеждает формат с живым видеорядом" },
  { no: "08", name: "Performance Video", desc: "Видео как перформанс-инструмент с прозрачным CPA и атрибуцией" },
];

export default function Networking() {
  return (
    <section id="networking" className="py-20 md:py-28 bg-black overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />08 / Тренды 2026
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Тренды, которые <span className="text-primary">изменят</span><br />стратегию контента.
          </h2>
          <p className="text-lg text-white/55 leading-relaxed max-w-[620px]">
            Восемь направлений, которые определят победителей видеомаркетинга в 2026 году. Мы разберём каждый из них на форуме.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 mt-12">
          <div className="flex flex-col border-t border-white/10">
            {ITEMS.map((item) => (
              <div key={item.no} className="flex items-center gap-6 py-6 border-b border-white/10 hover:pl-3 transition-all group">
                <span className="font-display text-xl text-white/35 w-10 shrink-0">{item.no}</span>
                <span className="font-display text-lg uppercase font-bold tracking-tight flex-1 group-hover:text-primary transition-colors">{item.name}</span>
                <span className="text-[13px] text-white/55 max-w-[240px] text-right leading-snug hidden sm:block">{item.desc}</span>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-[#0a0a0a] border border-white/10 p-8 flex flex-col gap-6">
            {["AI-видео за минуты", "Охват без бюджета через UGC", "Прямые продажи в ролике", "Персонализация на лету"].map((t, i) => (
              <div key={i} className="flex items-center gap-5 border-b border-white/10 pb-6 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-display font-black text-sm shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <span className="font-display text-base uppercase font-bold tracking-tight">{t}</span>
              </div>
            ))}
            <div className="mt-2 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-white/35 uppercase tracking-widest">Разбор на форуме</span>
              <span className="text-primary font-display font-black text-sm">29–30 мая 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}