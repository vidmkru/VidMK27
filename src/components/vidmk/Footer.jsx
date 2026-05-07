import React from "react";

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 72, behavior: "smooth" });
  };

  return (
    <footer className="bg-black pt-14 pb-8 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <div className="font-display text-[22px] font-black tracking-tight text-white mb-4">
              VidMK<span className="text-primary">26</span>
            </div>
            <p className="text-sm text-white/55 max-w-[340px]">Ежегодный форум создателей кино и видео. Главная B2B-площадка для брендов, блогеров и продакшенов.</p>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Форум</h5>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Программа</a>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Спикеры</a>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Боли</a>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Что получите</a>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Брендам</h5>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Тарифы</a>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Кейсы</a>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Оставить заявку</a>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">FAQ</a>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Контакты</h5>
            <a href="tel:+74950000000" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">+7 (495) 000-00-00</a>
            <a href="mailto:brands@vidmk.ru" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">brands@vidmk.ru</a>
            <span className="block text-sm text-white/55 py-1.5">Telegram для брендов</span>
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