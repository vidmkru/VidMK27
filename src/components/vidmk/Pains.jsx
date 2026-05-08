import React from "react";
import { motion } from "framer-motion";

const STATS = [
{ n: "82%", b: "всего интернет-трафика — видео", t: "Cisco прогнозирует: к 2026 году видео занимает подавляющую долю всего потребляемого контента в сети." },
{ n: "×3", b: "больше времени на странице бренда", t: "Страницы с видео удерживают пользователей втрое дольше, чем страницы только с текстом и фото." },
{ n: "−60%", b: "стоимость AI-продакшена vs традиционного", t: "Нейросети сократили стоимость производства видеоролика в 2–5 раз." },
{ n: "88%", b: "маркетологов получают положительный ROI от видео", t: "Видео — единственный формат контента, где большинство брендов видят прямую связь с продажами." }];


const NICHES = [
{ ico: "RE", h: "Недвижимость", p: "UGC-\u0442\u0443\u0440\u044B,\xA0\u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440,\xA0\u0436\u0438\u0432\u044B\u0435 \u044D\u0444\u0438\u0440\u044B \u0441 \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432,\xA0AI-\u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F \u0440\u0435\u043D\u0434\u0435\u0440\u043E\u0432 \u0432 \u0432\u0438\u0434\u0435\u043E" },
{ ico: "HR", h: "HoReCa", p: "Shorts \u0441 \u043A\u0443\u0445\u043D\u0435\u0439, \u0432\u0438\u0434\u0435\u043E\u043C\u0435\u043D\u044E \u0432 Reels, \u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0446\u0438\u0438 \u0441 \u0444\u0443\u0434-\u0431\u043B\u043E\u0433\u0435\u0440\u0430\u043C\u0438, \u0436\u0438\u0432\u044B\u0435 \u044D\u0444\u0438\u0440\u044B \u0441 \u0441\u043E\u0431\u044B\u0442\u0438\u0439" },
{ ico: "BF", h: "Beauty / Fashion", p: "\u041C\u0438\u043D\u0438-\u0441\u0435\u0440\u0438\u0430\u043B\u044B, AI-\u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0430, \u0437\u0430\u043A\u0443\u043B\u0438\u0441\u044C\u0435 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430, \u0436\u0438\u0432\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u044B \u043E\u043D\u043B\u0430\u0439\u043D" },
{ ico: "IT", h: "IT / SaaS", p: "Explainer-\u0432\u0438\u0434\u0435\u043E, \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430, \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u043E\u0432, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043A\u0435\u0439\u0441\u044B \u0432 Reels" },
{ ico: "FT", h: "Финтех / Банки", p: "\u041F\u043E\u043B\u0435\u0437\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442,\xA0AI-\u0430\u0432\u0430\u0442\u0430\u0440\u044B \u0434\u043B\u044F \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438, \u0433\u0435\u0439\u043C\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F \u0432 \u0432\u0438\u0434\u0435\u043E" },
{ ico: "MD", h: "Медицина", p: "\u0412\u0438\u0434\u0435\u043E-\u043E\u0442\u0437\u044B\u0432\u044B, \u0442\u0435\u043B\u0435\u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0430-\u043A\u043E\u043D\u0442\u0435\u043D\u0442, \u0434\u043E\u043A\u0442\u043E\u0440\u0430-\u0431\u043B\u043E\u0433\u0435\u0440\u044B. AI \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440 \u0438 \u0434\u0438\u0430\u0433\u043D\u043E\u0437\u043E\u0432" },
{ ico: "FM", h: "FMCG", p: "\u0420\u0435\u0446\u0435\u043F\u0442\u044B \u0438 \u043B\u0430\u0439\u0444\u0445\u0430\u043A\u0438 \u0432 Reels,\xA0AI-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u044B \u043F\u043E\u0434 \u0441\u0435\u0433\u043C\u0435\u043D\u0442" },
{ ico: "TR", h: "Туризм / Отели", p: "\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043E\u0444\u0435\u0440\u0412\u0438\u0434\u0435\u043E-\u0442\u0443\u0440\u044B \u043F\u043E \u043E\u0431\u044A\u0435\u043A\u0442\u0430\u043C, \u0432\u043B\u043E\u0433\u0438 \u043E\u0442 \u0442\u0440\u0435\u0432\u0435\u043B-\u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432." },
{ ico: "EV", h: "Ивент-индустрия", p: "\u041F\u0440\u043E\u043C\u043E-\u0440\u043E\u043B\u0438\u043A\u0438 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u0439, reels \u0441 \u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043E\u0439,\xA0UGC \u043E\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B,\xA0\u0442\u0438\u0437\u0435\u0440\u044B \u0430\u043D\u043E\u043D\u0441\u043E\u0432, \u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0435 \u0432\u0438\u0434\u0435\u043E" },
{ ico: "B2", h: "B2B / Консалтинг", p: "\u041F\u043E\u0434\u043A\u0430\u0441\u0442\u044B, \u044D\u043A\u0441\u043F\u0435\u0440\u0442\u043D\u044B\u0435 \u0438\u043D\u0442\u0435\u0440\u0432\u044C\u044E, \u043A\u0435\u0439\u0441-\u0432\u0438\u0434\u0435\u043E,\xA0AI-\u0430\u0432\u0430\u0442\u0430\u0440\u044B \u0441\u043F\u0438\u043A\u0435\u0440\u043E\u0432" },
{ ico: "GV", h: "Госструктуры", p: "\u0410\u043D\u0438\u043C\u0430\u0446\u0438\u044F, \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0435 \u0438\xA0" },
{ ico: "BP", h: "Блогер как продакшн", p: "Когда блогер — это полноценная съёмочная команда." },
{ ico: "ED", h: "EdTech", p: "Блогеры-преподаватели, YouTube-каналы курсов." },
{ ico: "AU", h: "Авто", p: "Тест-драйвы с авторами, обзоры, lifestyle." },
{ ico: "RT", h: "Retail / E-com", p: "Live-трансляции продаж, видеокаталоги, UGC." },
{ ico: "SP", h: "Спорт / Игры", p: "Стримеры, киберспорт, спортивные блогеры." }];


export default function Pains() {
  return (
    <section id="pains" className="py-20 md:py-28 bg-gradient-to-b from-black via-[#060606] to-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-16">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />01 / Для кого
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
              Видео — уже не опция. <span className="text-primary">Это новый стандарт</span> для любого бизнеса.
            </h2>
            <p className="text-lg text-white/55 leading-relaxed max-w-[720px]">
              Бренды, которые не говорят на языке видео в 2026 году, просто не слышны. Алгоритмы всех платформ отдают приоритет видеоконтенту.
            </p>
          </div>
          <div className="flex flex-col">
            {STATS.map((s) =>
            <div key={s.n} className="grid grid-cols-[90px_1fr] items-start gap-5 py-5 border-b border-white/10">
                <span className="font-display text-4xl text-primary font-black">{s.n}</span>
                <span className="text-sm text-white/55 leading-relaxed"><b className="text-white block text-[15px] mb-1">{s.b}</b>{s.t}</span>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-14">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Ниши
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7 max-w-[1280px]">
            Мы знаем задачи <span className="text-primary">вашей отрасли</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 mt-8">
          {NICHES.map((n) =>
          <motion.div key={n.ico} whileHover={{ borderColor: "hsl(47,100%,57%)" }}
          className="bg-[#0a0a0a] border border-white/10 rounded-[18px] p-5 flex flex-col gap-3 transition-colors group">
              <div className="flex items-center gap-3.5">
                <div className="hidden md:flex w-10 h-10 rounded-[10px] bg-primary/10 border border-primary/30 items-center justify-center text-primary font-display text-lg font-black shrink-0 group-hover:bg-primary group-hover:text-black transition-all">
                  {n.ico}
                </div>
                <h4 className="font-display text-sm uppercase font-bold leading-tight tracking-tight">{n.h}</h4>
              </div>
              <p className="text-xs text-white/55 leading-relaxed">{n.p}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}