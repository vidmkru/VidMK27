import React from "react";

export default function CommunitySection() {
  return (
    <section className="relative h-[450px] md:h-[550px] flex items-center overflow-hidden bg-black group">
      {/* Background image with zoom effect */}
      <div
        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
        style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/3ebf528ae_MPH_3588_resized.jpg')",
        }}
      />
      
      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50" />
      
      {/* Blur effect element */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] -top-40 right-0 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[700px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-6">
            <span className="w-8 h-px bg-primary" />Сообщество
          </span>
          
          <h2 className="font-display text-[clamp(32px,6vw,72px)] leading-[1.1] tracking-tight uppercase font-black text-white mb-4">
            Мы создаём<br />это вместе.
          </h2>
          
          <p className="font-display text-[clamp(24px,4vw,48px)] leading-[1.1] tracking-tight uppercase font-black text-primary mb-8">
            Меняем индустрию.
          </p>
          
          <div className="text-xs tracking-[.18em] uppercase text-white/50 font-semibold mb-6">
            29–30 мая 2026 · Москва + Онлайн
          </div>

          <div className="text-sm text-white/70 leading-relaxed mb-8 max-w-[600px]">
            <div>Для поддержки индустрии мы уменьшили цену Онлайн эфира до <span className="text-primary font-semibold">900 рублей</span>.</div>
            <div className="mt-1">7й зал кейсов для Брендов доступен <span className="text-primary font-semibold">бесплатно онлайн</span>.</div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <a
              href="#price"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("price")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block bg-primary text-black font-bold text-base px-10 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
            >
              Билеты
            </a>
            <a
              href="https://t.me/+WR2xOkyY4EbLQ7G6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-white/30 text-white font-bold text-base px-10 py-3 rounded-full uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
            >
              Чат форума
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}