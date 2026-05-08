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
            <button onClick={() => scrollTo("pains")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Боли</button>
            <button onClick={() => scrollTo("solutions")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Что получите</button>
            <button onClick={() => scrollTo("program")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Программа</button>
            <button onClick={() => scrollTo("speakers")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Спикеры</button>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Брендам</h5>
            <button onClick={() => scrollTo("price")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Тарифы</button>
            <button onClick={() => scrollTo("cases")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Кейсы</button>
            <a href="https://vidmk.ru/" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Основной сайт</a>
            <button onClick={() => scrollTo("faq")} className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">FAQ</button>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[.14em] uppercase text-white/35 font-semibold mb-4">Контакты</h5>
            <a href="tel:+74950000000" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">+7 922 677-78-78</a>
            <a href="mailto:brands@vidmk.ru" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">info@vidmk.ru</a>
            <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Анна — партнёры</a>
            <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="block text-sm text-white/55 py-1.5 hover:text-primary transition-colors">Диана — поддержка</a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between text-white/35 text-xs gap-3">
          <span>© 2026 VidMK. Все права защищены.</span>
          <span>Форум проводится в Soluxe Hotel Moscow, 29–30 мая 2026</span>
        </div>
      </div>
    </footer>);

}