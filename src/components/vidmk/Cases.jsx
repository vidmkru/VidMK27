import React from "react";

const CASES = [
  { brand: "BEAUTY · DTC", industry: "Косметика · DTC", title: "Нашли 12 микро-блогеров за 2 дня вместо 4 месяцев скаутинга", r1: { n: "×3.8", l: "ROAS\nза квартал" }, r2: { n: "−62%", l: "стоимости\nинтеграции" }},
  { brand: "ЗАСТРОЙЩИК", industry: "Недвижимость", title: "Запустили YouTube-канал с нуля — 0 → 84k за 6 месяцев", r1: { n: "84k", l: "подписчиков\nза 6 мес." }, r2: { n: "217", l: "сделок\nс видео" }},
  { brand: "SAAS · B2B", industry: "IT / SaaS", title: "Внедрили AI-пайплайн — 30 роликов/мес. вместо 4", r1: { n: "7.5×", l: "объём\nвидео-контента" }, r2: { n: "−70%", l: "себестоимости\nролика" }},
  { brand: "HoReCa", industry: "Ресторанная сеть", title: "Shorts-стратегия: 18M просмотров, +140% к трафику в залы", r1: { n: "18M", l: "просмотров\nза квартал" }, r2: { n: "+140%", l: "к посадке\nв залы" }},
  { brand: "ФИНТЕХ", industry: "Банк / финтех", title: "VK Видео как перформанс-канал — CPL −48%", r1: { n: "−48%", l: "CPL\nпо кредитам" }, r2: { n: "9.2M", l: "органических\nпросмотров" }},
  { brand: "EdTech", industry: "Образование", title: "3 контракта с авторами 1M+ за один кофе-брейк", r1: { n: "3", l: "контракта\nподписаны" }, r2: { n: "4.2M", l: "совокупная\nаудитория" }},
];

export default function Cases() {
  return (
    <section id="cases" className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />06 / Кейсы брендов
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Они уже <span className="text-primary">были</span>. <br />И увезли с форума вот что.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-14">
          {CASES.map((c, i) => (
            <article key={i} className="bg-[#0a0a0a] border border-white/10 rounded-[20px] overflow-hidden flex flex-col hover:-translate-y-1 hover:border-primary transition-all">
              <div className="aspect-[5/3] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center text-white/20 font-mono text-[10px] tracking-[.14em] uppercase relative">
                <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-lg px-3 py-1.5 rounded-full text-[10px] tracking-[.12em] uppercase z-10">{c.brand}</span>
              </div>
              <div className="p-7 flex flex-col gap-3.5 flex-1">
                <span className="text-[11px] tracking-[.14em] uppercase text-primary font-semibold">{c.industry}</span>
                <h3 className="font-display text-[17px] uppercase font-bold leading-tight tracking-tight">{c.title}</h3>
                <div className="flex gap-5 mt-auto pt-4 border-t border-white/10">
                  {[c.r1, c.r2].map((r, j) => (
                    <div key={j} className="flex-1">
                      <div className="font-display text-2xl text-primary font-black">{r.n}</div>
                      <div className="text-[11px] text-white/55 mt-1 tracking-wider whitespace-pre-line">{r.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}