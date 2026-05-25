import React from "react";
import { motion } from "framer-motion";

const ROLES = [
  {
    ico: "PR",
    title: "Руководители PR-направлений",
    desc: "Видео как инструмент репутации: как управлять образом бренда через контент в 2026 году.",
  },
  {
    ico: "BM",
    title: "Бренд-менеджеры",
    desc: "Как выстроить видео-ДНК бренда и работать с инфлюенсерами без потери идентичности.",
  },
  {
    ico: "PD",
    title: "Директора продуктовых отделов",
    desc: "Видео-воронки для продуктовых запусков. Как видео ускоряет путь клиента от знания до покупки.",
  },
  {
    ico: "CD",
    title: "Креативные директора",
    desc: "AI в креативном процессе, новые форматы, тренды видеопродакшна — год вперёд за два дня.",
  },
  {
    ico: "CC",
    title: "Руководители отделов контента",
    desc: "Процессы, команды, инструменты. Как выстроить контент-фабрику и не выгореть.",
  },
  {
    ico: "CMO",
    title: "Директора по маркетингу",
    desc: "Стратегия, бюджет, ROI. Закрытые CMO-сессии с разбором реальных кейсов топ-брендов.",
  },
  {
    ico: "IH",
    title: "In-house контент-команды",
    desc: "Инструменты, AI-пайплайны, процессы. Как производить больше — качественнее и дешевле.",
  },
];

export default function ForWhomBlock() {
  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="mb-12 max-w-[800px]">
          <h2 className="font-display text-[clamp(32px,5vw,72px)] leading-[1] tracking-tight uppercase font-black mb-5">
            Форум для тех, кто{" "}
            <span className="text-primary italic">принимает решения</span>{" "}
            о контенте.
          </h2>
          <p className="text-lg text-white/55 leading-relaxed">
            VidMK26 — форум для профессионалов. Площадка для тех, у кого уже есть бюджет, команда и задачи — и кому нужны конкретные решения, а не теория.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.ico}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ borderColor: "hsl(47,100%,57%)" }}
              className="bg-[#0d0d0d] border border-white/10 rounded-[18px] p-5 flex flex-col gap-3 transition-colors group"
            >
              <div className="font-display text-3xl font-black text-primary leading-none">{r.ico}</div>
              <h4 className="font-display text-[11px] uppercase font-black tracking-wider leading-snug text-white/80">{r.title}</h4>
              <p className="text-xs text-white/50 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.a
            href="#price"
            onClick={(e) => { e.preventDefault(); document.getElementById("price")?.scrollIntoView({ behavior: "smooth" }); }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: ROLES.length * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="bg-primary rounded-[18px] p-5 flex flex-col justify-between gap-4 cursor-pointer hover:bg-white transition-colors group"
          >
            <div className="font-display text-[clamp(20px,2.5vw,26px)] font-black uppercase leading-tight text-black">
              Узнаёте себя?<br />Вам сюда.
            </div>
            <div className="inline-flex items-center gap-2 bg-black text-primary font-bold text-sm px-5 py-3 rounded-full uppercase tracking-wider group-hover:bg-black/80 transition-colors w-full justify-center">
              Купить билет →
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}