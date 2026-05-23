import React, { useState } from "react";
import UniversalNavbar from "../components/shared/UniversalNavbar";

const SECTIONS = [
  ["pains2", "Вызовы"],
  ["solutions", "Что будет"],
  ["partners", "Участники"],
  ["networking", "Тренды"],
  ["speakers", "Спикеры"],
  ["faq", "FAQ"],
];
import Hero from "../components/vidmk/Hero";
import Ticker from "../components/vidmk/Ticker";
import PhotoGallery from "../components/vidmk/PhotoGallery";
import PhotoGallery2 from "../components/vidmk/PhotoGallery2";
import Pains from "../components/vidmk/Pains";
import PainsNiches from "../components/vidmk/PainsNiches";
import Pains2 from "../components/vidmk/Pains2";
import QuoteBanner from "../components/vidmk/QuoteBanner";
import Solutions from "../components/vidmk/Solutions";
import Partners from "../components/vidmk/Partners";
import Program from "../components/vidmk/Program";
import Networking from "../components/vidmk/Networking";
import InvestHall from "../components/vidmk/InvestHall";
import CreatorsSpeakers from "../components/creators/CreatorsSpeakers";
import CollaborationSection from "../components/creators/CollaborationSection";
import Tickets from "../components/vidmk/Tickets";
import Stats from "../components/vidmk/Stats";
import FAQ from "../components/vidmk/FAQ";
import FinalCTA from "../components/vidmk/FinalCTA";
import VenueBlock from "../components/shared/VenueBlock";
import Footer from "../components/vidmk/Footer";
import PriceCountdown from "../components/vidmk/PriceCountdown";
import CorporateBlock from "../components/vidmk/CorporateBlock";
import CommunitySection from "../components/vidmk/CommunitySection";
import AudienceToggle from "../components/vidmk/AudienceToggle";
import AIPersonalizer from "../components/vidmk/AIPersonalizer";
import SecretVideoModal from "../components/vidmk/SecretVideoModal";
import ClosedPartySection from "../components/vidmk/ClosedPartySection";
import VideoBlock from "../components/vidmk/VideoBlock";

const BANNERS = [
  {
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/04933388f_VidMK25_1_DSC00504.jpg",
    quote: "Здесь бизнес встречает контент,",
    highlight: "а контент — становится деньгами.",
    sub: "VidMK26 · 29–30 мая 2026",
    objectPosition: "center 30%",
  },
  {
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/175bb19ec_IMG_0431.jpg",
    quote: "Место, где рождаются",
    highlight: "партнёрства на миллионы.",
    sub: "Нетворкинг нового уровня",
    objectPosition: "center 60%",
  },
  {
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/1bd5d4aea_VidMK25_1_OA6_0132.jpg",
    quote: "Живые вопросы — живые ответы.",
    highlight: "Без скриптов и шаблонов.",
    sub: "200+ спикеров на одной площадке",
    objectPosition: "center 35%",
  },
  {
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/0453d41a8_VidMK25_1_IMG_0100.jpg",
    quote: "Soluxe Hotel Moscow —",
    highlight: "площадка, достойная амбиций.",
    sub: "Москва · 29–30 мая 2026",
    objectPosition: "center 40%",
  },
  {
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/5e565a4b1_MPH_4143.jpg",
    quote: "8 залов. 2 дня.",
    highlight: "Бесконечный поток инсайтов.",
    sub: "Программа VidMK26",
    objectPosition: "center 25%",
  },
  {
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/bb22b9163_MPH_4270.jpg",
    quote: "Не смотри как другие делают видео.",
    highlight: "Приди и сделай сам.",
    sub: "VidMK26 — форум создателей",
    objectPosition: "center 30%",
  },
];

export default function Home() {
  const [countdownDismissed, setCountdownDismissed] = useState(false);

  return (
    <div className={`font-text bg-background text-foreground overflow-x-hidden${!countdownDismissed ? " pb-12" : ""}`}>
      <UniversalNavbar sections={SECTIONS} />
      <Hero />
      <Ticker />
      <VideoBlock videoUrl="https://kinescope.io/bYDwGsgr1yX4Z7vHZ4tG4S" />
      <AudienceToggle />
      <Pains />
      
      {/* Secret video button */}
      <section className="py-8 md:py-12 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-center">
          <SecretVideoModal />
        </div>
      </section>
      
      <AIPersonalizer />
      <PhotoGallery />
      <PainsNiches />
      <QuoteBanner {...BANNERS[0]} />
      <Pains2 />
      <div id="solutions">
        <Solutions />
      </div>
      <QuoteBanner {...BANNERS[1]} />
      <Partners />
      <CommunitySection />
      <PhotoGallery2 />
      <QuoteBanner {...BANNERS[2]} />
      <Networking />
      <QuoteBanner {...BANNERS[3]} />
      <CreatorsSpeakers appearance={["Biz"]} />
      <QuoteBanner {...BANNERS[4]} />
      <ClosedPartySection />
      <Tickets />
      <CorporateBlock />
      <Stats />
      <div id="faq">
        <FAQ />
      </div>
      <CollaborationSection />
      <VenueBlock />
      <FinalCTA />
      <Footer
        pageDescription="Ежегодный форум создателей кино и видео. Главная B2B-площадка для брендов, блогеров и продакшенов."
        pageLinks={[
          { label: "Боли бизнеса", href: "/biz#pains2" },
          { label: "Что будет", href: "/biz#solutions" },
          { label: "Участники", href: "/biz#partners" },
          { label: "Спикеры", href: "/biz#speakers" },
          { label: "Билеты", href: "/biz#price" },
          { label: "FAQ", href: "/biz#faq" },
        ]}
      />
      {!countdownDismissed && <PriceCountdown onDismiss={() => setCountdownDismissed(true)} />}
    </div>
  );
}