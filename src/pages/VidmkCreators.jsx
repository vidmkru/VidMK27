import React, { useState, useEffect } from "react";
import { Calendar, MapPin, Star } from "lucide-react";
import HallsSection from "../components/creators/HallsSection";
import KeyThemeSection from "../components/creators/KeyThemeSection";
import CreatorsSpeakers from "../components/creators/CreatorsSpeakers";
import FeaturesSection from "../components/creators/FeaturesSection";
import DiscountsSection from "../components/creators/DiscountsSection";
import CollaborationSection from "../components/creators/CollaborationSection";
import OrganizerWord from "../components/creators/OrganizerWord";
import EcosystemSection from "../components/creators/EcosystemSection";
import PartnerIntegration from "../components/creators/PartnerIntegration";
import Tickets from "../components/vidmk/Tickets";
import FAQ from "../components/vidmk/FAQ";

const STATS = [
  { val: "5000+", label: "зрителей онлайн" },
  { val: "3000+", label: "участников" },
  { val: "8", label: "залов" },
  { val: "200+", label: "спикеров" },
  { val: "2", label: "дня" },
];

const TICKER_TEXT = "КИНО · ВИДЕО · AI · REELS · SHORTS · ПРОДАКШН · НЕЙРОСЕТИ · МОНТАЖ · VFX · РЕЖИССУРА · СЦЕНАРИЙ · АНИМАЦИЯ · ";

function Ticker() {
  return (
    <div className="border-y border-white/10 py-3 overflow-hidden bg-black">
      <div className="flex whitespace-nowrap" style={{ animation: "scroll 30s linear infinite" }}>
        {[...Array(3)].map((_, i) => (
          <span key={i} className="text-white/40 text-xs tracking-[.2em] uppercase font-text mr-8">{TICKER_TEXT}</span>
        ))}
      </div>
    </div>
  );
}

export default function VidmkCreators() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    const endDate = new Date("2026-05-29T10:00:00");
    const tick = () => {
      const now = new Date();
      const diff = endDate - now;
      if (diff <= 0) return;
      setDays(Math.floor(diff / 86400000));
      setHours(Math.floor((diff % 86400000) / 3600000));
      setMins(Math.floor((diff % 3600000) / 60000));
      setSecs(Math.floor((diff % 60000) / 1000));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-text">

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-black">
        {/* Video background */}
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://kinescope.io/embed/vjxCnaYYAp8ArGTB38gGwF?autoplay=1&mute=1&loop=1&controls=0&playsinline=1"
            className="absolute inset-0 w-full h-full"
            style={{ border: "none", pointerEvents: "none" }}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
          {/* Fallback photo shown behind iframe if video fails */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9ecd9b1f_IMG_0443.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center top",
              zIndex: -1,
            }}
          />
        </div>
        {/* Dark overlay */}
        <div className="absolute inset-0 z-[1] bg-black/60" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 z-[2]" style={{ background: "linear-gradient(to bottom, transparent, black)" }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 min-h-screen px-5 md:px-10 text-center pb-16 pt-8">
          {/* Logo */}
          <div className="mb-10 mt-4">
            <div className="font-display text-5xl md:text-6xl font-black tracking-tight leading-none">
              <span className="text-white">Vid</span><span className="text-primary">MK</span><span className="text-white">26</span>
            </div>
            <div className="text-white/55 text-xs tracking-[.2em] uppercase mt-1.5 font-text">форум создателей кино и видео</div>
          </div>

          {/* Headline */}
          <h1 className="font-display text-[clamp(30px,5.5vw,82px)] font-black uppercase leading-[1.0] tracking-tight mb-8 max-w-[900px]">
            Ежегодный форум и главная площадка
            <br />
            <span className="text-white/75">создателей кино и видео</span>
          </h1>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {["29–30 мая 2026", "Москва + Онлайн", "Soluxe Hotel Moscow"].map((text) => (
              <div key={text} className="inline-flex items-center px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-sm text-white/90 font-semibold">
                {text}
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <button
              onClick={() => document.getElementById("price")?.scrollIntoView({ behavior: "smooth" })}
              className="w-64 sm:w-auto bg-primary text-black font-bold text-base px-12 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
            >
              Купить билет
            </button>
            <button
              onClick={() => document.getElementById("speakers")?.scrollIntoView({ behavior: "smooth" })}
              className="w-64 sm:w-auto border border-white/40 text-white font-bold text-base px-12 py-4 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors"
            >
              Спикеры
            </button>
          </div>

          {/* Bottom nav */}
          <div className="absolute bottom-8 left-0 right-0 flex justify-between px-8 md:px-16 z-10">
            <button
              onClick={() => {}}
              className="text-white/40 hover:text-white transition-colors text-xs tracking-wider uppercase"
            >
              остаться на этой странице
            </button>
            <a
              href="/"
              className="text-white/40 hover:text-white transition-colors text-xs tracking-wider uppercase"
            >
              перейти на страницу для бизнеса
            </a>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <Ticker />

      {/* STATS */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {STATS.map((s) => (
              <div key={s.label} className="bg-[#050505] px-6 py-8 text-center">
                <div className="font-display text-4xl font-black text-primary leading-none">{s.val}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WILL BE THERE */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
                <span className="w-8 h-px bg-primary" />Кто будет?
              </span>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
                Профессионалы <span className="text-primary">кино и видео</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {["Маркетологи", "Блогеры", "Мобильные креаторы", "CG-специалисты", "Видеомейкеры", "Продюсеры", "Предприниматели", "Владельцы продакшнов", "Сценаристы", "Монтажеры", "Режиссеры"].map((r) => (
                  <span key={r} className="px-3 py-1.5 border border-white/15 rounded-full text-sm text-white/70 hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                    {r}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800&q=80"
                alt="Forum participants"
                className="w-full rounded-2xl object-cover aspect-video opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
              <div className="absolute bottom-4 left-4 right-4 flex gap-4 flex-wrap">
                <a href="https://vidmk.ru/uchastniki" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
                  Список компаний
                </a>
                <a href="https://t.me/+oZ8kw0zju91mYWMy" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 text-white font-bold text-sm px-5 py-2.5 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
                  Pre-party чат
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 HALLS */}
      <HallsSection />

      {/* KEY THEMES */}
      <KeyThemeSection />

      {/* SPEAKERS */}
      <CreatorsSpeakers />

      {/* 10 FEATURES */}
      <FeaturesSection />

      {/* TICKETS (shared with main site) */}
      <Tickets />

      {/* DISCOUNTS */}
      <DiscountsSection />

      {/* PARTNER INTEGRATION */}
      <PartnerIntegration />

      {/* COLLABORATION */}
      <CollaborationSection />

      {/* ORGANIZER WORD */}
      <OrganizerWord />

      {/* ECOSYSTEM */}
      <EcosystemSection />

      {/* FAQ (shared with main site) */}
      <FAQ />

      {/* CTA */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }} />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />29–30 мая · Москва
          </span>
          <h2 className="font-display text-[clamp(36px,5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-6">
            Встретимся на<br /><span className="text-primary">VidMK26</span>.
          </h2>
          <p className="text-base text-white/55 max-w-[500px] mx-auto mb-10 leading-relaxed">
            Soluxe Hotel Moscow. Количество мест ограничено — успей забрать свой билет по лучшей цене.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#price" onClick={(e) => { e.preventDefault(); document.getElementById("price")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              Купить билет
            </a>
            <a href="https://rasp.vidmk.ru/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
              Программа
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050505] border-t border-white/10 py-10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl font-black text-white">Vid<span className="text-primary">MK</span>26</div>
            <div className="text-xs text-white/30 mt-1">Форум создателей кино и видео</div>
          </div>
          <div className="flex gap-6">
            <a href="https://t.me/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">Telegram</a>
            <a href="https://vk.com/vidmkru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">VK</a>
            <a href="https://www.youtube.com/@VidMK" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">YouTube</a>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors text-sm">vidmk.ru</a>
          </div>
          <div className="text-xs text-white/25">© 2026 VidMK. 29–30 мая · Soluxe Hotel Moscow</div>
        </div>
      </footer>
    </div>
  );
}