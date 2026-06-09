import React from "react";

const ITEMS = [
{ no: "01", name: "AI-генерация видео", desc: "Нейросети создают готовые ролики за минуты — новый стандарт продакшена" },
{ no: "02", name: "Вертикальный формат", desc: "Shorts, Reels и TikTok обогнали горизонтальное видео по охватам" },
{ no: "03", name: "UGC-\u043A\u043E\u043D\u0442\u0435\u043D\u0442", desc: "Бренды переходят от студийных съёмок к пользовательскому контенту" },
{ no: "04", name: "\u043C\u0438\u043A\u0440\u043E\u0441\u0435\u0440\u0438\u0430\u043B\u044B", desc: "\u0412\u043E\u0432\u043B\u0435\u043A\u0430\u044E\u0449\u0438\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438" },
{ no: "05", name: "Live-коммерция", desc: "Трансляции с покупкой в один клик — +280% к конверсии vs. статики" },
{ no: "06", name: "Гиперперсонализация", desc: "AI адаптирует видео под сегмент, регион и поведение пользователя" },
{ no: "07", name: "Интерактивный контент", desc: "Квизы, опросы и интерактивное видео — вовлечённость в разы выше пассивного просмотра" },
{ no: "08", name: "Performance Video", desc: "Видео как перформанс-инструмент с прозрачным CPA и атрибуцией" }];


export default function Networking() {
  return (
    <section id="networking" className="py-20 md:py-28 bg-black overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Тренды 2026
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Тренды, которые <span className="text-primary">изменят</span><br />стратегию контента.
          </h2>
          <p className="text-lg text-white/55 leading-relaxed max-w-[620px] hidden">
            Восемь направлений, которые определят победителей видеомаркетинга в 2026 году. Мы разберём каждый из них на форуме.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 mt-12">
          <div className="flex flex-col border-t border-white/10">
            {ITEMS.map((item) =>
            <div key={item.no} className="flex items-center gap-6 py-6 border-b border-white/10 hover:pl-3 transition-all group">
                <span className="font-display text-xl text-white/35 w-10 shrink-0">{item.no}</span>
                <span className="font-display text-lg uppercase font-bold tracking-tight flex-1 group-hover:text-primary transition-colors">{item.name}</span>
                <span className="text-[13px] text-white/55 max-w-[240px] text-right leading-snug hidden sm:block">{item.desc}</span>
              </div>
            )}
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/10 aspect-[3/4] relative">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b498be198_VidMK25_1_MPH_3001.jpg"
              alt="VidMK нетворкинг"
              className="w-full h-full object-cover" />
            
          </div>
        </div>
      </div>
    </section>);

}