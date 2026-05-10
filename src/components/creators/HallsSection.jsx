import React from "react";

const HALLS = [
  { num: "1", title: "Главный зал · Big Stage", desc: "Хедлайнеры индустрии, открытие, ключевые панели. Прямая трансляция на всю страну.", wide: true },
  { num: "2", title: "Кино и сериалы", desc: "Режиссура, продюсирование, индустриальные кейсы, кастинг, рынок прав." },
  { num: "3", title: "Реклама", desc: "Брендированный контент, постпродакшн, креатив, тендеры." },
  { num: "4", title: "YouTube · VK Видео", desc: "Алгоритмы, монетизация, платформы и продюсирование каналов." },
  { num: "5", title: "Reels · Shorts", desc: "Короткие форматы: сценарий, съёмка, продвижение, монетизация." },
  { num: "6", title: "AI Production", desc: "Нейросети в видео: стек, пайплайны, юр. вопросы, цены." },
  { num: "7", title: "Зал инвестиций и питчингов", desc: "Авторы и студии питчат проекты инвесторам и каналам в живом формате." },
  { num: "8", title: "Зал менторов", desc: "Личные консультации со спикерами по вашим проектам — по записи." },
];

export default function HallsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Карта форума
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3">
          8 параллельных залов<br />+ <span className="text-primary">Зона менторов</span> и B2B-нетворкинг.
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[600px]">
          Каждый зал — отдельный мир со своими спикерами и темами. Программу составляете сами: выбираете нужное и идёте куда хотите.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {/* Hall 1 — wide */}
          <div className="col-span-2 md:col-span-2 rounded-2xl border-2 border-primary/60 bg-[#0a0a0a] p-6 hover:border-primary transition-colors">
            <div className="font-display text-5xl font-black text-primary leading-none mb-3">1</div>
            <div className="font-display text-sm font-bold uppercase tracking-wider mb-1">{HALLS[0].title}</div>
            <p className="text-xs text-white/45 leading-relaxed">{HALLS[0].desc}</p>
          </div>

          {/* Hall 2 */}
          <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 hover:border-primary/40 transition-colors">
            <div className="font-display text-5xl font-black text-white/30 leading-none mb-3">2</div>
            <div className="font-display text-sm font-bold uppercase tracking-wider mb-1">{HALLS[1].title}</div>
            <p className="text-xs text-white/45 leading-relaxed">{HALLS[1].desc}</p>
          </div>

          {/* Halls 3–6 */}
          {HALLS.slice(2, 6).map((h) => (
            <div key={h.num} className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 hover:border-primary/40 transition-colors">
              <div className="font-display text-5xl font-black text-white/30 leading-none mb-3">{h.num}</div>
              <div className="font-display text-sm font-bold uppercase tracking-wider mb-1">{h.title}</div>
              <p className="text-xs text-white/45 leading-relaxed">{h.desc}</p>
            </div>
          ))}

          {/* Hall 7 */}
          <div className="rounded-2xl border border-white/15 bg-[#0d0d1a] p-6 hover:border-primary/40 transition-colors">
            <div className="font-display text-5xl font-black text-white/30 leading-none mb-3">7</div>
            <div className="font-display text-sm font-bold uppercase tracking-wider mb-1">{HALLS[6].title}</div>
            <p className="text-xs text-white/45 leading-relaxed">{HALLS[6].desc}</p>
          </div>

          {/* Hall 8 */}
          <div className="rounded-2xl border border-white/15 bg-[#0d0d1a] p-6 hover:border-primary/40 transition-colors">
            <div className="font-display text-5xl font-black text-white/30 leading-none mb-3">8</div>
            <div className="font-display text-sm font-bold uppercase tracking-wider mb-1">{HALLS[7].title}</div>
            <p className="text-xs text-white/45 leading-relaxed">{HALLS[7].desc}</p>
          </div>

          {/* B2B Match Zone */}
          <div className="rounded-2xl border-2 border-primary bg-primary p-6">
            <div className="font-display text-5xl font-black text-black leading-none mb-3">B2B</div>
            <div className="font-display text-sm font-bold uppercase tracking-wider mb-1 text-black">Match Zone</div>
            <p className="text-xs text-black/60 leading-relaxed">15-минутные встречи 1-на-1 с продакшнами, брендами и блогерами.</p>
          </div>
        </div>
      </div>
    </section>
  );
}