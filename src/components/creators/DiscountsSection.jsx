import React from "react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function DiscountsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-3">
          <span className="w-8 h-px bg-primary" />Специальная цена
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-2">
          Как купить <span className="text-primary">дешевле.</span>
        </h2>
        <p className="text-base text-white/50 mb-6 max-w-[550px]">
          Мы любим, когда приходят командой и приглашают друзей.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Corporate */}
          <div className="rounded-2xl border-2 border-primary/50 bg-[#0a0a0a] overflow-hidden relative group">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-35 transition-opacity"
              style={{
                backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a917660ae_image.png')",
              }}
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 p-7 flex flex-col gap-3">
              <div className="text-[10px] tracking-[.15em] uppercase text-primary font-bold">Команда от 4 человек</div>
              <div className="font-display text-5xl font-black text-primary leading-none">-15%</div>
              <div className="font-display text-base font-bold uppercase tracking-tight">Корпоративный билет</div>
              <p className="text-xs text-white/45 leading-relaxed">При покупке от 4 билетов одной компанией — скидка 15% на любой тариф. Подойдёт для in-house команд и продакшнов.</p>
            </div>
          </div>

          {/* Discount App */}
          <div className="rounded-2xl border-2 border-primary/50 bg-[#0a0a0a] p-7 flex flex-col gap-3">
            <div className="text-[10px] tracking-[.15em] uppercase text-white/40 font-bold">Дискаунт приложение</div>
            <div className="font-display text-5xl font-black text-primary leading-none">до -90%</div>
            <div className="font-display text-base font-bold uppercase tracking-tight">Специальная цена</div>
            <p className="text-xs text-white/45 leading-relaxed flex-1">Мы подготовили простые задания, выполняя которые можно получить значительный дискаунт на билеты категории STANDART. Вы содействуете нам, а мы предоставляем возможности для вас.</p>
            <MagneticButton
              href="https://t.me/vidmkru"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-primary text-black font-bold text-sm px-6 py-2.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors text-center block"
            >
              Приложение TG
            </MagneticButton>
          </div>

          {/* Referral */}
          <div className="rounded-2xl border-2 border-primary/50 bg-[#0a0a0a] p-7 flex flex-col gap-3">
            <div className="text-[10px] tracking-[.15em] uppercase text-white/40 font-bold">Партнерская программа</div>
            <div className="font-display text-5xl font-black text-primary leading-none">20%</div>
            <div className="font-display text-base font-bold uppercase tracking-tight">Реферальный кешбек</div>
            <p className="text-xs text-white/45 leading-relaxed flex-1">Заполните форму амбассадора — получите личный промокод и 20% от стоимости каждого билета, купленного по нему.</p>
            <MagneticButton
              href="https://partner.vidmk.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-primary text-black font-bold text-sm px-6 py-2.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors text-center block"
            >
              Регистрация партнера
            </MagneticButton>
          </div>
        </div>


      </div>
    </section>);

}