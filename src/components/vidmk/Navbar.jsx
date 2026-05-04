import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all border-b border-white/10 ${scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-black/50 backdrop-blur-md"}`}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between h-[72px]">
        <button onClick={() => scrollTo("top")} className="font-display text-[22px] font-black tracking-tight text-white">
          VidMK<span className="text-primary">26</span>
        </button>
        <div className="hidden lg:flex items-center gap-7 text-sm text-white/55 font-medium">
          {[["pains","Для кого"],["pains2","Вызовы"],["program","Что будет"],["partners","Участники"],["networking","Тренды"],["invest","Инвестзал"],["speakers","Спикеры"],["price","Цена"]].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)} className="hover:text-primary transition-colors">{label}</button>
          ))}
        </div>
        <button onClick={() => scrollTo("price")} className="bg-primary text-black font-bold text-[13px] px-5 py-3 rounded-full tracking-wider uppercase hover:bg-white transition-colors">
          Купить билет
        </button>
      </div>
    </nav>
  );
}