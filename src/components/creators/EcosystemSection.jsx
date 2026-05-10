import React from "react";

const PROJECTS = [
  { name: "VidMK Forum", desc: "Ежегодный форум создателей кино и видео. 3000+ участников, 200+ спикеров.", url: "https://vidmk.ru", badge: "Форум" },
  { name: "rasp.vidmk.ru", desc: "Расписание и программа форума. Все спикеры, темы и залы.", url: "https://rasp.vidmk.ru", badge: "Программа" },
  { name: "VidMK Club", desc: "Закрытый клуб продакшнов — ежемесячные встречи, база подрядчиков, внутренние ресурсы.", url: "#", badge: "Клуб" },
  { name: "VidMK Online", desc: "Онлайн-трансляции и архив записей всех лекций форума.", url: "#", badge: "Онлайн" },
  { name: "Invest Hall", desc: "Зал инвестиций — питчинги проектов инвесторам и платформам в прямом эфире.", url: "https://vidmk.ru/investzal", badge: "Инвестиции" },
  { name: "VidMK Media", desc: "Редакция и медиа-ресурсы форума: новости, интервью, репортажи.", url: "https://t.me/vidmkru", badge: "Медиа" },
];

export default function EcosystemSection() {
  return (
    <section className="py-20 md:py-28 bg-black relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Экосистема
        </span>
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
          VidMK — это <span className="text-primary">экосистема.</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[600px] leading-relaxed">
          Форум — только один из проектов. Вокруг него выстроена целая инфраструктура для роста в видеоиндустрии.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/40 transition-colors flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="font-display text-base font-bold uppercase tracking-tight group-hover:text-primary transition-colors">{p.name}</div>
                <span className="text-[10px] tracking-[.12em] uppercase border border-primary/30 text-primary px-2 py-1 rounded-full whitespace-nowrap">{p.badge}</span>
              </div>
              <p className="text-sm text-white/45 leading-relaxed">{p.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}