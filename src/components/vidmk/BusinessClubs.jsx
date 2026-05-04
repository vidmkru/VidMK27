import React, { useState, useRef } from "react";
import { Plus, ChevronRight, ChevronLeft } from "lucide-react";

const CLUBS = [
  {
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/45c39b4bf_generated_image.png",
    name: "Клуб Лидеров",
    desc: "Федеральная сеть предпринимателей, объединяющая более 3 500 владельцев бизнеса по всей России.",
  },
  {
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/38423ded9_generated_image.png",
    name: "ОПОРА РОССИИ",
    desc: "Общероссийская общественная организация малого и среднего предпринимательства, 450+ отделений.",
  },
  {
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/1cd4bc4e5_generated_image.png",
    name: "Деловая Россия",
    desc: "Организация динамично развивающихся компаний несырьевого сектора. Свыше 5 000 участников.",
  },
  {
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b6103e681_generated_image.png",
    name: "Сколково",
    desc: "Бизнес-школа и инновационный центр для развития высокотехнологичного бизнеса нового поколения.",
  },
  {
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/bb5a315f1_generated_image.png",
    name: "РСПП",
    desc: "Российский союз промышленников и предпринимателей — ведущее объединение крупного бизнеса страны.",
  },
  {
    logo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/190f6e4e8_generated_image.png",
    name: "Empire Club",
    desc: "Премиальный закрытый клуб для топ-менеджеров и владельцев компаний с оборотом от 500 млн ₽.",
  },
];

export default function BusinessClubs() {
  const [active, setActive] = useState(null);
  const scrollRef = useRef(null);

  const handleClick = (name) => {
    setActive(prev => prev === name ? null : name);
  };

  const activeClub = active === "__add__" ? null : CLUBS.find(c => c.name === active);
  const showAddPanel = active === "__add__";

  return (
    <section id="business-clubs" className="py-20 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px] mb-14">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Бизнес-клубы партнёры
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
            Крупнейшие бизнес-клубы <span className="text-primary">уже на форуме</span>.
          </h2>
          <p className="mt-4 text-lg text-white/55 leading-relaxed max-w-[620px]">
            Ведущие деловые объединения России привезут своих членов на VidMK26 — прямой доступ к сотням первых лиц компаний.
          </p>
        </div>

        {/* Horizontal scroll row */}
        <div className="relative">
          <button
            onClick={() => scrollRef.current?.scrollBy({ left: -240, behavior: "smooth" })}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors hidden md:flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors hidden md:flex"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {CLUBS.map((club) => {
            const isActive = active === club.name;
            return (
              <button
                key={club.name}
                onClick={() => handleClick(club.name)}
  
                className={`flex-shrink-0 flex flex-col items-center gap-4 p-6 rounded-2xl border transition-all duration-200 w-[180px] md:w-[210px] cursor-pointer
                  ${isActive
                    ? "bg-[#111] border-primary"
                    : "bg-[#0a0a0a] border-white/10 hover:border-primary/50 hover:bg-[#0f0f0f]"
                  }`}
              >
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden bg-white flex items-center justify-center shrink-0">
                  <img
                    src={club.logo}
                    alt={club.name}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <span className={`font-display text-sm uppercase font-black tracking-tight text-center leading-tight transition-colors ${isActive ? "text-primary" : "text-white"}`}>
                  {club.name}
                </span>
              </button>
            );
          })}

          {/* Add your club card */}
          <button
            onClick={() => setActive(prev => prev === "__add__" ? null : "__add__")}
            className={`flex-shrink-0 flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border border-dashed transition-all duration-200 w-[180px] md:w-[210px] cursor-pointer text-center
              ${active === "__add__" ? "border-primary bg-primary/10" : "border-primary/40 bg-primary/5 hover:bg-primary/10 hover:border-primary"}`}
          >
            <div className="w-14 h-14 rounded-xl border border-primary/40 flex items-center justify-center text-primary">
              <Plus className="w-7 h-7" />
            </div>
            <span className="font-display text-sm uppercase font-black tracking-tight text-primary leading-tight">
              Добавить бизнес клуб
            </span>
          </button>
        </div>
        </div>

        {/* Description panel */}
        <div
          className={`mt-4 overflow-hidden transition-all duration-300 ${(activeClub || showAddPanel) ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
        >
          {activeClub && (
            <div className="border border-primary/30 bg-primary/5 rounded-2xl px-7 py-5">
              <p className="font-display text-sm uppercase font-bold text-primary mb-1">{activeClub.name}</p>
              <p className="text-[15px] text-white/70 leading-relaxed">{activeClub.desc}</p>
            </div>
          )}
          {showAddPanel && (
            <div className="border border-primary/30 bg-primary/5 rounded-2xl px-7 py-5">
              <p className="font-display text-sm uppercase font-bold text-primary mb-1">Добавить бизнес клуб</p>
              <p className="text-[15px] text-white/70 leading-relaxed">
                Мы приглашаем бизнес-клубы к сотрудничеству. Напишите нам в Telegram:{" "}
                <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  @annya_yana
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}