import React from "react";

const DEFAULT_LINKS = [
  { label: "Боли", href: "/creators#pains" },
  { label: "Что получите", href: "/creators#solutions" },
  { label: "Программа", href: "/creators#program" },
  { label: "Спикеры", href: "/creators#speakers" },
  { label: "Билеты", href: "/creators#price" },
  { label: "FAQ", href: "/creators#faq" },
];

export default function Footer({ pageLinks, pageDescription }) {
  const links = pageLinks || DEFAULT_LINKS;
  const description = pageDescription || "Ежегодный форум создателей кино и видео. Главная B2B-площадка для брендов, блогеров и продакшенов.";

  return (
    <footer className="bg-black pt-14 pb-8 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1.5fr_1.5fr] gap-10">

          {/* Logo + description + page-specific nav links */}
          <div>
            <a href="/" className="inline-block font-display text-[22px] font-black tracking-tight text-white mb-3 hover:text-primary transition-colors">
              VidMK<span className="text-primary">26</span>
            </a>
            <p className="text-sm text-white/55 mb-6 leading-relaxed">{description}</p>
            <div className="flex flex-col gap-0.5">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="text-left text-sm text-white/50 py-1 hover:text-primary transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Страницы */}
          <div>
            <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Страницы</h5>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm font-bold text-white/70 py-1.5 hover:text-primary transition-colors">VidMK26 для креаторов</a>
            <a href="https://biz.vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">VidMK26 для бизнеса</a>
            <a href="https://rasp.vidmk.ru" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Программа VidMK26</a>
            <a href="https://vidmk.ru/investzal" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Зал инвесторов VidMK26</a>
            <a href="https://vidmk.ru/pitching" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Питчинг VidMK26</a>
            <a href="/community" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Развитие комьюнити</a>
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
            <a href="tel:+79226777878" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">+7 922 677-78-78</a>
            <a href="mailto:info@vidmk.ru" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">info@vidmk.ru</a>
            <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Анна — партнёры</a>
            <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/50 py-1.5 hover:text-primary transition-colors">Диана — поддержка</a>
          </div>

        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between text-white/35 text-xs gap-3">
          <span>© 2026 VidMK. Все права защищены.</span>
          <span>Форум проводится в Soluxe Hotel Moscow, 29–30 мая 2026</span>
        </div>
      </div>
    </footer>
  );
}