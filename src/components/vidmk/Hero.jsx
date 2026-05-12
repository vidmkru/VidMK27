import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/98ba16043_VZG_3198.jpg";

const META = [
  { lbl: "Посетители", val: "3 000+" },
  { lbl: "Спикеры", val: "200+" },
  { lbl: "Блогеры", val: "400+" },
  { lbl: "Онлайн-зрители", val: "5 000+" },
  { lbl: "Залов", val: "8" },
  { lbl: "Дней", val: "2" },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header id="top" className="relative flex flex-col overflow-hidden pt-[90px] pb-0">
      {/* Glows */}
      <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,204,36,0.35),transparent_60%)] blur-[40px] z-0" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,204,36,0.2),transparent_60%)] blur-[40px] z-0" />
      {/* Grid */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
      }} />

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-8 items-start">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <a
            href="#venue"
            onClick={(e) => { e.preventDefault(); document.getElementById("venue")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/20 rounded-full text-xs tracking-widest uppercase text-white backdrop-blur-md bg-white/5 hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_hsl(47,100%,57%)]" style={{ animation: "pulse-dot 2s infinite" }} />
            29–30 мая 2026 · Soluxe Hotel Moscow
          </a>

          <h1 className="font-display text-[clamp(28px,4vw,58px)] leading-[1.05] tracking-tight mt-7 mb-7 uppercase font-black">
            Ваш бренд<br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px hsl(47,100%,57%)" }}>в главном</span><br />
            <span className="text-primary">видео-событии</span><br />
            года <span className="text-primary">/</span> <span className="text-primary">2026</span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed text-white/55 max-w-[560px] mb-10">
            VidMK26 — форум, где <b className="text-white font-semibold">3000+ создателей видео</b> и <b className="text-white font-semibold">400+ блогеров с совокупным охватом 500M</b> встречаются с брендами. Два дня, чтобы начать масштабировать бизнес через видео.
          </p>

          <div className="flex gap-3.5 flex-wrap items-center">
            <button onClick={() => scrollTo("price")} className="inline-flex items-center gap-3 bg-primary text-black font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:bg-white hover:-translate-y-0.5 transition-all">
              Купить билет <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo("solutions")} className="inline-flex items-center px-8 py-[18px] rounded-full font-bold text-[15px] tracking-wider uppercase text-white border border-white/20 hover:border-primary hover:text-primary transition-all">
              Что даст форум бренду
            </button>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[3/4] rounded-[28px] overflow-hidden bg-secondary border border-white/20 max-h-[593px] self-start"
        >
          <img src={HERO_IMG} alt="Участники форума VidMK" className="absolute inset-0 w-full h-full object-cover object-[center_15%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
          <div className="absolute z-10 top-6 left-6 bg-primary text-black px-5 py-3.5 rounded-2xl font-extrabold text-[13px] -rotate-[4deg]">
            +500M охватов на площадке
          </div>
          <div className="absolute z-10 bottom-6 right-6 bg-primary text-black px-5 py-3.5 rounded-2xl font-extrabold text-[13px] rotate-[3deg] max-w-[220px]">
            B2B-зона
            <small className="block font-medium text-[11px] opacity-75 mt-1">встречи с инфлюенсерами 1-на-1</small>
          </div>
        </motion.div>
      </div>

      {/* Stats row — full width, below both columns */}
      <div className="relative z-10 w-full mt-4 pb-8">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-5 py-5 border-t border-white/10">
            {META.map((m) => (
              <div key={m.lbl} className="flex flex-col gap-1">
                <span className="text-[11px] tracking-widest uppercase text-white/35 truncate">{m.lbl}</span>
                <span className="font-display text-2xl md:text-4xl text-white font-black whitespace-nowrap">{m.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
        {/* FOOTER */}
    </header>
  );
}