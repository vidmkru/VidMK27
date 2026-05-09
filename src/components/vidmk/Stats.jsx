import React from "react";

const STATS = [
  { n: "3 000+", l: "Участников\nофлайн" },
  { n: "5 000+", l: "Зрителей\nонлайн" },
  { n: "200+", l: "Спикеров\nна сцене" },
  { n: "400+", l: "Блогеров\nна площадке" },
  { n: "8", l: "Залов\nпараллельно" },
  { n: "2", l: "Дня\n29–30 мая" },
];

export default function Stats() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 72, behavior: "smooth" });
  };

  return (
    <section className="bg-primary text-black py-20 overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-black font-bold mb-5">
          Форум в цифрах
        </span>
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black max-w-[900px]">
          Масштаб, который работает на ваш <span className="bg-black text-primary px-1">бренд</span>.
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6 mt-12">
          {STATS.map((s) => (
            <div key={s.n} className="flex flex-col gap-1.5">
              <span className="font-display text-[clamp(22px,2.8vw,40px)] leading-none tracking-tight font-black tabular-nums">{s.n}</span>
              <span className="text-[13px] font-semibold uppercase tracking-wider opacity-70 whitespace-pre-line leading-snug">{s.l}</span>
              {s.n === "200+" && (
                <a
                  href="https://rasp.vidmk.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold underline underline-offset-2 opacity-60 hover:opacity-100 transition-opacity leading-snug mt-0.5"
                >
                  Полное расписание →
                </a>
              )}
            </div>
          ))}
        </div>
        <div className="mt-12 pt-10 border-t border-black/20 flex flex-wrap justify-between items-center gap-5">
          <h3 className="font-display text-[clamp(20px,2.5vw,36px)] font-black uppercase tracking-tight leading-tight">
            Каждый 5-й посетитель —<br />топ-агентство или бренд из топ-500.
          </h3>
          <button onClick={() => scrollTo("price")} className="bg-black text-primary font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:bg-white hover:text-black transition-colors">
            Купить билет →
          </button>
        </div>
      </div>
    </section>
  );
}