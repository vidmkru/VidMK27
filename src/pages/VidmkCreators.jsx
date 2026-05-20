import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { base44 } from "@/api/base44Client";
import UniversalNavbar from "../components/shared/UniversalNavbar";
import MagneticButton from "../components/ui/MagneticButton.jsx";
import HallsSection from "../components/creators/HallsSection.jsx";
import CrisisTransition from "../components/creators/CreisisTransition";
import KeyThemeSection from "../components/creators/KeyThemeSection";
import CreatorsSpeakers from "../components/creators/CreatorsSpeakers";
import FeaturesSection from "../components/creators/FeaturesSection";
import DiscountsSection from "../components/creators/DiscountsSection";
import CollaborationSection from "../components/creators/CollaborationSection";
import FeedbackSection from "../components/creators/FeedbackSection";
import InviteSection from "../components/creators/InviteSection";
import OrganizerWord from "../components/creators/OrganizerWord";
import EcosystemSection from "../components/creators/EcosystemSection";
import SchoolsCarousel from "../components/creators/SchoolsCarousel.jsx";
import PartnerIntegration from "../components/creators/PartnerIntegration";
import RegionsPromoBlock from "../components/creators/RegionsPromoBlock";
import VenueBlock from "../components/shared/VenueBlock";
import CommunitySection from "../components/creators/CommunitySection";
import TechPartnersSection from "../components/creators/TechPartnersSection";
import InfoPartnersSection from "../components/creators/InfoPartnersSection";
import Tickets from "../components/vidmk/Tickets";
import FAQ from "../components/vidmk/FAQ";
import PriceCountdown from "../components/vidmk/PriceCountdown";

const STATS = [
{ val: "5000+", label: "зрителей онлайн" },
{ val: "3000+", label: "участников" },
{ val: "8", label: "залов" },
{ val: "200+", label: "спикеров" },
{ val: "2", label: "дня" }];

const SECTIONS = [
  ["key-themes", "Темы"],
  ["speakers", "Спикеры"],
  ["features", "Что будет"],
  ["price", "Билеты"],
  ["discounts", "Скидки"],
  ["venue", "Где и когда"],
  ["faq", "FAQ"],
];

const TICKER_TEXT = "КИНО · ВИДЕО · AI · REELS · SHORTS · ПРОДАКШН · НЕЙРОСЕТИ · МОНТАЖ · VFX · РЕЖИССУРА · СЦЕНАРИЙ · АНИМАЦИЯ · ";

function Ticker() {
  return (
    <div className="border-y border-white/10 py-3 overflow-hidden bg-black">
      <div className="flex whitespace-nowrap" style={{ animation: "scroll 30s linear infinite" }}>
        {[...Array(3)].map((_, i) =>
        <span key={i} className="text-white/40 text-xs tracking-[.2em] uppercase font-text mr-8">{TICKER_TEXT}</span>
        )}
      </div>
    </div>);

}

export default function VidmkCreators() {
  const [countdownDismissed, setCountdownDismissed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoMinDelayDone = React.useRef(false);
  const videoLoaded = React.useRef(false);

  const tryShowVideo = () => {
    if (videoMinDelayDone.current && videoLoaded.current) {
      setVideoReady(true);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      videoMinDelayDone.current = true;
      tryShowVideo();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    base44.auth.me().then((u) => setIsAdmin(u?.role === 'admin')).catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <div className={`min-h-screen bg-black text-white font-text${!countdownDismissed ? " pb-12" : ""}`}>
      {showNavbar && <UniversalNavbar sections={SECTIONS} />}

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-black">
        {/* Video background */}
        <div className="absolute inset-0 z-0">
          {/* Fallback/preload photo — shown for 5s until video is ready */}
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9ecd9b1f_IMG_0443.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center top",
              opacity: videoReady ? 0 : 1,
              zIndex: 1
            }} />
          <iframe
            src="https://kinescope.io/embed/vjxCnaYYAp8ArGTB38gGwF?autoplay=1&mute=1&loop=1&controls=0&playsinline=1&quality=480p"
            className="absolute inset-0 w-full h-full"
            style={{ border: "none", pointerEvents: "none" }}
            allow="autoplay; fullscreen"
            allowFullScreen
            onLoad={() => { videoLoaded.current = true; tryShowVideo(); }}
          />
        </div>
        {/* Dark overlay */}
        <div className="absolute inset-0 z-[1] bg-black/60" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 z-[2]" style={{ background: "linear-gradient(to bottom, transparent, black)" }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col min-h-screen px-5 md:px-10 text-center">

          {/* TOP: Logo + badges */}
          <div className="flex flex-col items-center pt-10 md:pt-14">
            <a href="/creators">
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
                alt="VidMK26"
                className="h-14 md:h-20 w-auto" />
            </a>
            
            <div className="flex flex-wrap gap-3 justify-center mt-5">
              {["29–30 мая 2026", "Москва + Онлайн"].map((text) =>
              <div key={text} className="inline-flex items-center px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-sm text-white/90 font-semibold">
                  {text}
                </div>
              )}
              <a
                href="#venue"
                onClick={(e) => { e.preventDefault(); document.getElementById("venue")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-sm text-white/90 font-semibold hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >Soluxe Hotel Moscow</a>
            </div>
          </div>

          {/* MIDDLE: spacer */}
          <div className="flex-1 max-h-[15vh] md:max-h-[30vh]" />

          {/* BOTTOM: Headline + Buttons + link */}
          <div className="flex flex-col items-center gap-4 pb-8 md:pb-6 relative w-full">
            <h1 className="font-display text-[clamp(22px,2.4vw,36px)] font-black uppercase leading-[1.1] tracking-tight text-white/60 text-center px-4">
              Ежегодный форум и главная площадка<br />создателей кино и видео
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full px-4">
              <MagneticButton
                onClick={() => document.getElementById("price")?.scrollIntoView({ behavior: "smooth" })}
                variant="primary"
                className="w-full sm:w-auto">
                
                Купить билет
              </MagneticButton>
              <MagneticButton
                onClick={() => document.getElementById("speakers")?.scrollIntoView({ behavior: "smooth" })}
                variant="secondary"
                className="w-full sm:w-auto">
                
                Спикеры
              </MagneticButton>
            </div>
            <a
              href="/biz"
              className="absolute right-0 bottom-0 pb-16 md:pb-14 text-white/35 hover:text-white transition-colors text-xs tracking-wider uppercase hidden sm:block">
              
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
            {STATS.map((s) =>
            <div key={s.label} className="bg-[#050505] px-6 py-8 text-center">
                <div className="font-display text-4xl md:text-6xl font-black text-primary leading-none">{s.val}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mt-2">{s.label}</div>
              </div>
            )}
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
              <div className="flex flex-wrap gap-2 mb-4">
                {["Продюсеры", "Режиссёры", "Операторы", "Монтажеры", "Актёры", "AI-креаторы", "CG-специалисты", "Владельцы продакшнов", "Сценаристы", "Видеомейкеры", "Мобильные креаторы"].map((r) =>
                <span key={r} className="px-3 py-1.5 border border-primary/40 rounded-full text-sm text-white/80 hover:border-primary hover:text-primary transition-colors cursor-default">
                    {r}
                  </span>
                )}
              </div>
              <p className="text-sm text-white/55 mb-3">Маркетологи, PR-директора, СММ, Бизнес, Инвесторы, Блогеры, Агентства

              </p>
              <a href="/biz" className="inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider hover:text-white transition-colors">
                → Перейти на страницу для бизнеса
              </a>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-video md:mt-12">
              <iframe
                src="https://kinescope.io/embed/hKvbEZfkJnwaxTxweQ99b4?cc=false"
                className="w-full h-full"
                style={{ border: "none" }}
                allow="autoplay; fullscreen"
                allowFullScreen />
              
            </div>
          </div>
        </div>
      </section>

      {/* 8 HALLS */}
      <div id="halls">
        <HallsSection />
      </div>

      {/* CRISIS TRANSITION */}
      <CrisisTransition />

      {/* INVITES */}
      <InviteSection />

      {/* KEY THEMES */}
      <div id="key-themes">
        <KeyThemeSection />
      </div>

      {/* SPEAKERS */}
      <div id="speakers">
        <CreatorsSpeakers appearance={["Main"]} />
      </div>

      {/* 10 FEATURES */}
      <div id="features">
        <FeaturesSection />
      </div>

      {/* TICKETS (shared with main site) */}
      <Tickets />

      {/* DISCOUNTS */}
      <div id="discounts">
        <DiscountsSection />
      </div>

      {/* COMMUNITY */}
      <CommunitySection />

      {/* COLLABORATION */}
      <CollaborationSection />

      {/* FEEDBACK */}
      <FeedbackSection />

      {/* ORGANIZER WORD */}
      <OrganizerWord />

      {/* TECH PARTNERS */}
      <TechPartnersSection />

      {/* INFO PARTNERS */}
      <InfoPartnersSection />

      {/* SCHOOLS */}
      <SchoolsCarousel />

      {/* ECOSYSTEM */}
      <div id="ecosystem">
        <EcosystemSection />
      </div>

      {/* PARTNER INTEGRATION */}
      <div id="partner-integration">
        <PartnerIntegration />
      </div>

      {/* VENUE */}
      <div id="venue">
        <VenueBlock />
      </div>

      {/* FAQ (shared with main site) */}
      <div id="faq">
        <FAQ />
      </div>

      {/* REGIONS PROMO */}
      <RegionsPromoBlock />

      {/* CTA */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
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
            <a href="#price" onClick={(e) => {e.preventDefault();document.getElementById("price")?.scrollIntoView({ behavior: "smooth" });}}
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
      <footer className="bg-black pt-14 pb-8 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1.5fr_1.5fr] gap-10">

            {/* Logo + description + nav links */}
            <div>
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
                alt="VidMK26"
                className="h-8 w-auto mb-4" />
              <p className="text-sm text-white/55 mb-6 leading-relaxed">
                Ежегодный форум создателей кино и видео. Главная площадка для продюсеров, режиссеров, монтажеров и AI-креаторов.
              </p>
              <div className="flex flex-col gap-0.5">
                <a href="/creators#features" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Что есть на форуме</a>
                <a href="/creators#price" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Билеты</a>
                <a href="/creators#speakers" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Спикеры</a>
                <a href="https://rasp.vidmk.ru" target="_blank" rel="noopener noreferrer" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">Программа</a>
                <a href="/creators#faq" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">FAQ</a>
                <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">@VidMK_support</a>
              </div>
            </div>

            {/* Страницы */}
            <div>
              <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Страницы</h5>
              <a href="/creators" className="block text-sm font-bold text-white/70 py-1.5 hover:text-primary transition-colors">VidMK26 для креаторов</a>
              <a href="/biz" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">VidMK26 для бизнеса</a>
              <a href="https://rasp.vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Программа VidMK26</a>
              <a href="https://vidmk.ru/investzal" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Зал инвесторов VidMK26</a>
              <a href="https://vidmk.ru/pitching" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Питчинг VidMK26</a>
              <a href="https://t.me/vidmk_promo_bot" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Дискаунт приложение</a>
              <a href="http://partner.vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Партнёрская программа</a>
              <a href="/regions" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Чаты городов 🗺️</a>
            </div>

            {/* Экосистема */}
            <div>
              <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Экосистема VidMK</h5>
              <a href="https://platform.vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Образовательная платформа</a>
              <a href="https://hov.pro" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Клуб продакшенов HoV</a>
              <a href="https://skillout.pro" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">SKILLOUT хакатон</a>
              <a href="https://hub.skillout.pro" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Хаб AI креаторов</a>
              <a href="https://vidmk.ru/reset" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Вечеринки RESET</a>
              <a href="https://t.me/+VKvlGzSqlHowZWI6" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Чат RESET</a>
            </div>

            {/* Контакты */}
            <div>
              <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Контакты</h5>
              <a href="tel:+79933433411" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">+7 993 343 3411</a>
              <a href="mailto:info@vidmk.ru" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">info@vidmk.ru</a>
              <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Анна — партнёры</a>
              <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Диана — поддержка</a>
              <a href="mailto:anabot@internet.ru" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Анастасия Ботова (PR) — anabot@internet.ru</a>
            </div>

          </div>
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between text-white/35 text-xs gap-3">
            <span>© 2026 VidMK. Все права защищены.</span>
            <span>Форум проводится в Soluxe Hotel Moscow, 29–30 мая 2026</span>
          </div>
        </div>
      </footer>
      {!countdownDismissed && <PriceCountdown onDismiss={() => setCountdownDismissed(true)} />}

      </div>);

}