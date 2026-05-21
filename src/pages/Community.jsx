import React, { useEffect, useState } from "react";
import { Send, Globe, Mail, Phone, Users, Zap, Megaphone, Video, ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import UniversalNavbar from "../components/shared/UniversalNavbar";
import Footer from "../components/vidmk/Footer";

const SECTIONS = [
["story", "История"],
["members", "Участники"],
["actions", "Шаги"],
["join", "Вступить"]];


export default function Community() {
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    base44.entities.CommunityClub.list("order", 100).
    then((data) => setClubs(data.filter((c) => c.is_active)));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-text">
      <UniversalNavbar sections={SECTIONS} />

      {/* HERO */}
      <section className="relative min-h-[70vh] flex flex-col justify-center py-28 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-25" style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/3ebf528ae_MPH_3588_resized.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="absolute w-[700px] h-[700px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 w-full">
          <a href="/creators">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
              alt="VidMK26"
              className="h-12 md:h-16 w-auto mb-8" />
            
          </a>

          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-6">
            <span className="w-8 h-px bg-primary" />Закрытая встреча · Форум VidMK26
          </span>

          <h1 className="font-display text-[clamp(36px,6vw,88px)] leading-[0.95] tracking-tight uppercase font-black mb-6">
            Развитие<br /><span className="text-primary">Комьюнити</span>
          </h1>

          <p className="text-base md:text-lg text-white/55 max-w-[680px] leading-relaxed mb-8">29 мая в рамках форума VidMK26 в Москве пройдет закрытый круглый стол для руководителей бизнес-клубов, союзов, ассоциаций и профессиональных сообществ.

          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#join"
              onClick={(e) => {e.preventDefault();document.getElementById("join")?.scrollIntoView({ behavior: "smooth" });}}
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-7 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              
              Вступить в пул <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#members"
              onClick={(e) => {e.preventDefault();document.getElementById("members")?.scrollIntoView({ behavior: "smooth" });}}
              className="inline-flex items-center gap-2 border border-white/25 text-white/70 text-sm px-7 py-3 rounded-full uppercase tracking-wider hover:border-primary hover:text-primary transition-colors">
              
              Участники
            </a>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Событие, которого ещё не было
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-10">
            Историческая <span className="text-primary">встреча</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-base text-white/65 leading-relaxed">
              <p>
                <span className="text-white font-semibold">Москва, 29–30 мая 2026 года. Форум VidMK.</span> Событие, которого ещё не было за всю новейшую историю России.
              </p>
              <p>
                Впервые за одним столом соберутся лидеры <span className="text-primary font-bold">12 отраслевых объединений</span> — от строительства до IT, от атомной промышленности до креативных индустрий, от производственного сектора до туризма.
              </p>
              <p>Их объединяет общая угроза: поодиночке некоторые отрасли стагнируют. Алгоритмы душат охваты. Санкции, налоги, кадровый голод, нейросети — барьеров становится всё больше, а общих инструментов продвижения нет.

              </p>
              <p>
                Каждое сообщества решает это в своей замкнутой системе. И каждый признаёт: это невозможно.
              </p>
            </div>

            {/* Цитата */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <p className="text-white/70 text-sm leading-relaxed italic mb-4">
                «Мы не будем создавать альянс на бумаге. Мы не будем писать устав. Мы просто возьмём и сделаем первый шаг. Это не громкие слова. Это конкретные действия, которые начнутся сразу после форума.»
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/aef138fcb_image.png"
                  alt="Ираклий Цезаров"
                  className="w-10 h-10 rounded-full object-cover" />
                
                <div>
                  <div className="font-bold text-white text-sm">Ираклий Цезаров</div>
                  <div className="text-xs text-primary">Организатор круглого стола</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* МЕСТО И ВРЕМЯ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Текст слева */}
            <div>
              <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 mb-8">
                <p className="text-xs text-primary uppercase tracking-widest font-bold mb-4">Где и когда</p>
                <h3 className="font-display text-[40px] font-black text-white mb-6 leading-tight">Soluxe Hotel Moscow</h3>
                <div className="flex flex-col sm:flex-row gap-8">
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-2">Дата</p>
                    <p className="text-lg font-bold text-white">29 мая 2026</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-2">Время</p>
                    <p className="text-lg font-bold text-white">13:00 МСК</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8">
                <p className="text-xs text-primary uppercase tracking-widest font-bold mb-4">Локация</p>
                <p className="text-sm text-white/45 leading-relaxed">Закрытый зал переговоров для лидеров отраслевых объединений. Историческая встреча, которая определит новый формат взаимодействия между отраслями.</p>
              </div>
            </div>

            {/* Фото справа */}
            <div className="flex items-center justify-center">
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/d2d103a2a_image.png"
                alt="Зал заседаний — Soluxe Hotel Moscow"
                className="w-full max-w-md h-auto object-contain rounded-2xl" />
              
            </div>
          </div>
        </div>
      </section>

      {/* ИТОГИ ВСТРЕЧИ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[700px]">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Результат встречи
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-8">
              Итог круглого <span className="text-primary">стола</span>
            </h2>

            <div className="bg-black border border-primary/30 rounded-2xl p-8">
              <p className="text-white font-bold text-xl leading-snug mb-4">Будет создан координационный пул лидеров отраслевых объединений.

              </p>
              <p className="text-base text-white/45 leading-relaxed">
                Это не ассоциация. Не союз. Не юридическое лицо.<br />
                Это живой механизм совместного взаимного продвижения, который начнёт работать немедленно.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ПЕРВЫЕ ШАГИ */}
      <section id="actions" className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Конкретные действия
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Первые <span className="text-primary">шаги</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
            {
              icon: Megaphone,
              num: "01",
              title: "Единый репост-пул",
              desc: "12 лидеров делятся лучшим контентом друг друга, мгновенно увеличивая охваты каждого в разы."
            },
            {
              icon: Globe,
              num: "02",
              title: "Совместный пресс-релиз",
              desc: "В федеральные СМИ — одна новость, 12 голосов, вся страна узнаёт, что отрасли объединяются."
            },
            {
              icon: Video,
              num: "03",
              title: "Видеопроект «Голос лидеров»",
              desc: "12 откровенных ответов на вопрос «Что душит вашу отрасль?». Общий ролик, единый хештег, рекордный охват."
            }].
            map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/40 transition-colors">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-display text-[40px] font-black text-white/5 leading-none">{item.num}</span>
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{item.title}</h3>
                  <p className="text-sm text-white/45 leading-relaxed">{item.desc}</p>
                </div>);

            })}
          </div>

          <div className="mt-10 bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <Zap className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white mb-1">Уже в июне — первый тест в действии</p>
                <p className="text-sm text-white/50 leading-relaxed">
                  Если первые шаги дадут результат — пул получит постоянный статус, а его участники получат реальный инструмент федерального продвижения, не уступающий по эффективности бюджетам крупных корпораций.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* УЧАСТНИКИ */}
      <section id="members" className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Состав первой волны
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Кто войдёт <span className="text-primary">в пул</span>
          </h2>

          {clubs.length === 0 ?
          <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div> :

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {clubs.map((club) =>
            <div
              key={club.id}
              className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 flex flex-col gap-3 hover:border-primary/30 transition-colors">
              
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-white/5 shrink-0 flex items-center justify-center">
                    {club.leader_photo_url ?
                <img src={club.leader_photo_url} alt={club.leader_name} className="w-full h-full object-cover" /> :

                <span className="text-sm font-bold text-white/30">{club.leader_name.charAt(0)}</span>
                }
                  </div>
                  <div>
                    <div className="font-display text-[12px] font-black uppercase tracking-tight text-white leading-tight mb-0.5">
                      {club.leader_name}
                    </div>
                    {club.description &&
                <p className="text-[11px] text-white/40 leading-relaxed line-clamp-3">{club.description}</p>
                }
                  </div>
                  <div className="mt-auto">
                    {club.website_url ?
                <a href={club.website_url} target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary font-semibold leading-tight hover:text-white transition-colors">
                        {club.club_name}
                      </a> :

                <div className="text-[11px] text-primary font-semibold leading-tight">{club.club_name}</div>
                }
                  </div>
                </div>
            )}
            </div>
          }

          <p className="mt-8 text-sm text-white/35 text-center">
            Пул будет открыт для присоединения других лидеров, которые готовы не говорить, а делать.
          </p>
        </div>
      </section>

      {/* ЗНАЧИМОСТЬ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Историческая значимость
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-6">
              Прецедент, которого<br /><span className="text-primary">не было</span>
            </h2>
            <p className="text-base text-white/55 leading-relaxed mb-6">
              В современной России ещё не было прецедента, когда лидеры совершенно разных отраслей — не конкуренты, не смежные цепочки, а именно представители разных экономических вселенных — сядут за один стол и договорятся о совместной информационной стратегии.
            </p>
            <p className="text-base text-white/70 font-semibold">
              Это не про «лоббизм».<br />
              Это про выживание в новых условиях, где поодиночке не видно, не слышно, не пробить.
            </p>

            <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-6 text-left">
              <p className="text-[11px] uppercase tracking-widest text-primary font-bold mb-3">Форум VidMK — точка сборки</p>
              <p className="text-sm text-white/55 leading-relaxed">
                Мероприятие, которое изначально задумывалось как профессиональная площадка для видеопродакшена, станет исторической платформой для межотраслевого объединения.
              </p>
              <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-xs text-primary hover:text-white transition-colors font-semibold">
                vidmk.ru <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* JOIN / CTA */}
      <section id="join" className="py-20 md:py-28 bg-[#050505] relative overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-[600px] mx-auto text-center">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Присоединиться
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-5">
              Готов <span className="text-primary">действовать?</span>
            </h2>
            <p className="text-base text-white/50 mb-10 leading-relaxed">
              Пул открыт для лидеров отраслевых объединений. Если вы готовы не говорить, а делать — свяжитесь с организатором.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[700px] mx-auto">
              {/* Ираклий Цезаров */}
              <div className="bg-white/5 border border-white/15 rounded-2xl p-6">
                <div className="flex flex-col items-center gap-4">
                  <img
                    src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/aef138fcb_image.png"
                    alt="Ираклий Цезаров"
                    className="w-20 h-20 rounded-full object-cover border-2 border-primary/30" />
                  
                  <div className="text-center">
                    <div className="font-bold text-white text-lg">Ираклий Цезаров</div>
                    <div className="text-xs text-primary uppercase tracking-widest font-semibold mt-1">Организатор круглого стола</div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <a
                      href="https://t.me/IrakliCezarov"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-primary text-black font-bold text-xs px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide">
                      
                      <Send className="w-3.5 h-3.5" /> Telegram
                    </a>
                    <a
                      href="mailto:MediaAlliance@vidmk.ru"
                      className="inline-flex items-center justify-center gap-1.5 border border-white/20 text-white/60 text-xs px-4 py-2.5 rounded-full hover:border-white/40 hover:text-white transition-colors">
                      
                      <Mail className="w-3.5 h-3.5" /> Email
                    </a>
                    <a
                      href="tel:+79261654162"
                      className="inline-flex items-center justify-center gap-1.5 border border-white/20 text-white/60 text-xs px-4 py-2.5 rounded-full hover:border-white/40 hover:text-white transition-colors">
                      
                      <Phone className="w-3.5 h-3.5" /> Телефон
                    </a>
                  </div>
                </div>
              </div>

              {/* Денис Мищенко */}
              <div className="bg-white/5 border border-white/15 rounded-2xl p-6">
                <div className="flex flex-col items-center gap-4">
                  <img
                    src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/edda20cb9_2026-05-21182527.png"
                    alt="Денис Мищенко"
                    className="w-20 h-20 rounded-full object-cover border-2 border-primary/30" />
                  
                  <div className="text-center">
                    <div className="font-bold text-white text-lg">Денис Мищенко</div>
                    <div className="text-xs text-primary uppercase tracking-widest font-semibold mt-1">Основатель VidMK</div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <a
                      href="https://t.me/lv_denis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-primary text-black font-bold text-xs px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide">
                      
                      <Send className="w-3.5 h-3.5" /> Telegram
                    </a>
                    <a
                      href="mailto:info@vidmk.ru"
                      className="inline-flex items-center justify-center gap-1.5 border border-white/20 text-white/60 text-xs px-4 py-2.5 rounded-full hover:border-white/40 hover:text-white transition-colors">
                      
                      <Mail className="w-3.5 h-3.5" /> Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer
        pageDescription="Закрытая встреча лидеров отраслевых объединений на форуме VidMK26. Координационный пул для совместного продвижения."
        pageLinks={[
        { label: "История встречи", href: "/community#story" },
        { label: "Участники пула", href: "/community#members" },
        { label: "Первые шаги", href: "/community#actions" },
        { label: "Вступить в пул", href: "/community#join" },
        { label: "Форум VidMK26", href: "/creators" }]
        } />
      
    </div>);

}