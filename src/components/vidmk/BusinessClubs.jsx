import React from "react";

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {CLUBS.map((club) => (
            <div
              key={club.name}
              className="group bg-black hover:bg-[#0d0d0d] transition-colors p-8 flex flex-col gap-5"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/10 shrink-0 flex items-center justify-center">
                <img
                  src={club.logo}
                  alt={club.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg uppercase font-black tracking-tight group-hover:text-primary transition-colors">
                  {club.name}
                </h3>
                <p className="text-[14px] text-white/55 leading-relaxed">
                  {club.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}