import React from "react";
import { Send } from "lucide-react";

export default function DiscountsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Скидки
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3">
          Как купить <span className="text-primary">дешевле.</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[550px]">
          Мы любим, когда приходят командой и приглашают друзей. И платим за это.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {/* Corporate */}
          <div className="rounded-2xl border-2 border-primary/50 bg-[#0a0a0a] p-7 flex flex-col gap-3">
            <div className="text-[10px] tracking-[.15em] uppercase text-primary font-bold">Команда от 4 человек</div>
            <div className="font-display text-5xl font-black text-primary leading-none">-15%</div>
            <div className="font-display text-base font-bold uppercase tracking-tight">Корпоративный билет</div>
            <p className="text-xs text-white/45 leading-relaxed">При покупке от 4 билетов одной компанией — скидка 15% на любой тариф. Подойдёт для in-house команд и продакшнов.</p>
          </div>

          {/* Student */}
          <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-7 flex flex-col gap-3">
            <div className="text-[10px] tracking-[.15em] uppercase text-white/40 font-bold">Студентам вузов</div>
            <div className="font-display text-5xl font-black text-primary leading-none">-40%</div>
            <div className="font-display text-base font-bold uppercase tracking-tight">Студенческий билет</div>
            <p className="text-xs text-white/45 leading-relaxed">~25 аккредитованных кино- и медиа-вузов. Покажите студенческий билет — получите тариф Standart за 5 340 ₽.</p>
          </div>

          {/* Ambassador */}
          <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-7 flex flex-col gap-3">
            <div className="text-[10px] tracking-[.15em] uppercase text-white/40 font-bold">Амбассадор VidMK</div>
            <div className="font-display text-5xl font-black text-primary leading-none">20%</div>
            <div className="font-display text-base font-bold uppercase tracking-tight">Реферальный кэшбек</div>
            <p className="text-xs text-white/45 leading-relaxed">Заполните форму амбассадора — получите личный промокод и 20% от стоимости каждого билета, купленного по нему.</p>
          </div>
        </div>

        {/* TG Bot */}
        <div className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-base font-bold uppercase tracking-tight">TG-бот VidMK</div>
            <p className="text-sm text-white/45 mt-1">Подпишитесь — получите промокод на −1 000 ₽ и анонсы спикеров раньше всех.</p>
          </div>
          <a
            href="https://t.me/vidmkru"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-primary text-black font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors whitespace-nowrap inline-flex items-center gap-2">
            
            <Send className="w-4 h-4" />
            Открыть бот в Telegram
          </a>
        </div>
      </div>
    </section>);

}