import React from "react";
import { motion } from "framer-motion";

const NICHES = [
{ ico: "RE", h: "Недвижимость", p: "UGC-туры,\xA0виртуальный просмотр,\xA0живые эфиры с объектов,\xA0AI-генерация рендеров в видео" },
{ ico: "HR", h: "HoReCa", p: "Shorts с кухней, видеоменю в Reels, коллаборации с фуд-блогерами, живые эфиры с событий" },
{ ico: "BF", h: "Beauty / Fashion", p: "Мини-сериалы, AI-примерка, закулисье производства, живые показы онлайн" },
{ ico: "IT", h: "IT / SaaS", p: "Explainer-видео, демонстрации продукта, анимация интерфейсов, короткие кейсы в Reels" },
{ ico: "FT", h: "Финтех / Банки", p: "Полезный контент,\xA0AI-аватары для поддержки, геймификация в видео" },
{ ico: "MD", h: "Медицина", p: "Видео-отзывы, телемедицина-контент, доктора-блогеры. AI анимация процедур и диагнозов" },
{ ico: "FM", h: "FMCG", p: "Рецепты и лайфхаки в Reels,\xA0AI-персонализация рекламы под сегмент" },
{ ico: "TR", h: "Туризм / Отели", p: "Персонализированные видео, Видео-туры по объектам, влоги от трэвел-блогеров." },
{ ico: "EV", h: "Ивент-индустрия", p: "Промо-ролики мероприятий, reels с атмосферой,\xA0UGC от команды,\xA0тизеры анонсов, оперативное видео" },
{ ico: "B2", h: "B2B / Консалтинг", p: "Подкасты, экспертные интервью, кейс-видео,\xA0AI-аватары спикеров" },
{ ico: "GV", h: "Госструктуры", p: "Анимация, актуальные форматы контента" },
{ ico: "BP", h: "Блогер как продакшн", p: "Когда блогер — это полноценная съёмочная команда." },
{ ico: "ED", h: "EdTech", p: "Блогеры-преподаватели, YouTube-каналы курсов." },
{ ico: "AU", h: "Авто", p: "Тест-драйвы с авторами, обзоры, lifestyle." },
{ ico: "RT", h: "Retail / E-com", p: "Live-трансляции продаж, видеокаталоги, UGC." },
{ ico: "SP", h: "Спорт / Игры", p: "Стримеры, киберспорт, спортивные блогеры." }];

export default function PainsNiches() {
  return (
    <section className="pb-20 md:pb-28 bg-gradient-to-b from-black via-[#060606] to-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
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
    </section>
  );
}