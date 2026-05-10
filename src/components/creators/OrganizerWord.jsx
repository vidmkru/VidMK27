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
                Мы строим форум не вокруг статусных имён, а вокруг людей и реальных задач индустрии. Кризис в производстве, управление, нейросети, смена трафика — всё это обсуждается открыто, без корпоративного глянца.
              </p>
              <p>
                Каждый год форум уверенно растет на 50%, создаёт десятки партнёрств. Является мостом для киноиндустрии и инвесторов, для бизнеса и продакшенов.
              </p>
              <p>
                Ключевая идея VidMK - увеличение значимости профессионалов, связанных с созданием Кино и Видео.
                Мы убеждены, что они владеют уникальными талантами и инструментами, благодаря которым создается контент, влияющий на развитие всех отраслей, страны и мира.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-display font-black text-lg shrink-0 overflow-hidden">
                <img src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/997a6482b_image.png" alt="Денис Мищенко" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-bold text-white">Денис Мищенко</div>
                <div className="text-sm text-white/45">Основатель VidMK, организатор форума</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/997a6482b_image.png"
                alt="Денис Мищенко"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
            </div>
            <div className="absolute bottom-5 left-5 right-5">
              <blockquote className="font-display text-xl font-black uppercase leading-tight tracking-tight">
                «Индустрия меняется быстрее, чем успеваем меняться мы. <span className="text-primary">VidMK позволяет оставаться актуальными»</span>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}