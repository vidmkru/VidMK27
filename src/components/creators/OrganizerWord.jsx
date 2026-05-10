import React from "react";

export default function OrganizerWord() {
  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Слово организатора
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 items-start">
          <div>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
              Почему <span className="text-primary">VidMK26</span><br />— не просто конференция.
            </h2>
            <div className="space-y-5 text-base text-white/65 leading-relaxed">
              <p>
                VidMK начался как небольшой форум для видеомейкеров. Сейчас это главная площадка кино- и видеоиндустрии России — 3 000+ участников, 200+ спикеров, 8 залов.
              </p>
              <p>
                Мы строим форум не вокруг статусных имён, а вокруг реальных задач индустрии. Кризис в производстве, смена алгоритмов, нейросети, новые модели монетизации — всё это обсуждается честно, без корпоративного глянца.
              </p>
              <p>
                Каждый год форум меняет несколько сотен карьер и запускает десятки партнёрств. Именно здесь режиссёры находят инвесторов, блогеры — бренды, продакшны — клиентов.
              </p>
              <p className="text-white font-semibold">
                Приходите не за контентом — приходите за результатом.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-display font-black text-lg">И</div>
              <div>
                <div className="font-bold text-white">Илья Гончаренко</div>
                <div className="text-sm text-white/45">Основатель VidMK, организатор форума</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
                alt="Организатор"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
            </div>
            <div className="absolute bottom-5 left-5 right-5">
              <blockquote className="font-display text-xl font-black uppercase leading-tight tracking-tight">
                «Индустрия меняется быстрее, чем мы успеваем объяснять. <span className="text-primary">VidMK — место, где это объясняют.</span>»
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}