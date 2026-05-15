import React from "react";
import { Link } from "react-router-dom";

export default function Reset() {
  return (
    <div className="min-h-screen bg-black text-white font-text flex flex-col items-center justify-center relative overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://kinescope.io/embed/vjxCnaYYAp8ArGTB38gGwF?autoplay=1&mute=1&loop=1&controls=0&playsinline=1"
          className="absolute inset-0 w-full h-full"
          style={{ border: "none", pointerEvents: "none" }}
          allow="autoplay; fullscreen"
          allowFullScreen
        />
        {/* Fallback */}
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

      {/* Overlays */}
      <div className="absolute inset-0 z-[1] bg-black/70" />
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[2]" style={{ background: "linear-gradient(to bottom, transparent, black)" }} />
      <div className="absolute top-0 left-0 right-0 h-48 z-[2]" style={{ background: "linear-gradient(to top, transparent, black)" }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 max-w-2xl mx-auto gap-8">
        {/* Logo */}
        <a href="/creators">
          <img
            src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
            alt="VidMK26"
            className="h-12 md:h-16 w-auto opacity-80"
          />
        </a>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/50 bg-primary/10 text-primary text-xs font-bold tracking-[.18em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Скоро
        </div>

        {/* Heading */}
        <div>
          <h1 className="font-display text-[clamp(48px,8vw,100px)] font-black uppercase leading-none tracking-tight text-white">
            RESET
          </h1>
          <p className="text-white/50 text-lg md:text-xl mt-3 font-text font-light leading-relaxed">
            Страница вечеринок RESET появится совсем скоро.
          </p>
        </div>

        {/* Video player */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/10 aspect-video shadow-2xl">
          <iframe
            src="https://kinescope.io/embed/hKvbEZfkJnwaxTxweQ99b4?cc=false"
            className="w-full h-full"
            style={{ border: "none" }}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </div>

        <p className="text-white/35 text-sm">
          Пока посмотрите видео о форуме VidMK26
        </p>

        {/* Button */}
        <Link
          to="/creators"
          className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-8 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
        >
          ← На главную
        </Link>
      </div>
    </div>
  );
}