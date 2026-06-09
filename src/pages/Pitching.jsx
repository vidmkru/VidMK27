import React, { useState, useEffect } from "react";
import { ArrowUpRight, Send, Mail, Phone } from "lucide-react";
import UniversalNavbar from "../components/shared/UniversalNavbar";
import Footer from "../components/vidmk/Footer";
import CollaborationSection from "../components/creators/CollaborationSection";
import PitchingSpeakers from "../components/pitching/PitchingSpeakers";
import VenueBlock from "../components/shared/VenueBlock";
import { base44 } from "@/api/base44Client";

const SECTIONS = [
["nominations", "Номинации"],
["jury", "Жюри"],
["venue", "Место и время"]];


const NOMINATIONS = [
{
  name: "Шоу для телеканалов и платформ",
  desc: "Мы ждем твою заявку на шоу для тв и digital. Жанр и тематика не так важны. Главное, чтобы был понятен формат и движок проекта."
},
{
  name: "Сериалы",
  desc: "Мы ждем многосерийные фильмы с несколькими эпизодами, желательно от 8 серий. Жанр не так важен — пожалуйста, всё, что вас вдохновляет."
}];


const JURY = [
{ name: "Татьяна Матвеева", role: "Главный редактор АНО 'ИРИ'" },
{ name: "Олег Титов", role: "Креативный продюсер Medium Quality Production" },
{ name: "Галина Стрижевская", role: "Продюсер кинокомпании Gala Production" },
{ name: "Екатерина Беар", role: "Ведущий специалист контент-студии 'Юг.Кино'" },
{ name: "Лидия Филиппова", role: "Режиссер, продюсер Фонда поддержки регионального кинематографа" },
{ name: "Максим Казанцев", role: "Креативный продюсер КиноЦех" },
{ name: "Валерия Любимова", role: "Президент ассоциации АПРОДО К" },
{ name: "Вячеслав Попов", role: "Генеральный продюсер Trigger Film" },
{ name: "Алексей Федоров", role: "Директор по производству RUTUBE и PREMIER" },
{ name: "Владислав Вульфович", role: "Генеральный продюсер ООО '495 Медиа'" }];


const STAGES = [
{ num: "1", title: "15 апреля — 11 мая", desc: "Приём заявок и отбор на конкурс" },
{ num: "2", title: "12–20 мая", desc: "Дистанционная работа с заявками в шорт-листе" },
{ num: "3", title: "30 мая", desc: "Очный питчинг в Москве перед экспертами и жюри" },
{ num: "4", title: "ИЮНЬ", desc: "Подписание соглашений на производство продукта" }];


const SHOW_REQUIREMENTS = [
"Название",
"Жанр",
"Хронометраж",
"Идея: инсайт, почему эта идея родилась",
"Описание проекта",
"Формат и структура",
"Ведущий/ведущие и критерии выбора",
"Референсы по визуалу, темпу, жанру",
"Целевая аудитория",
"Важные детали проекта",
"Контакты"];


const SERIES_REQUIREMENTS = [
"Название",
"Жанр",
"Логлайн",
"Синопсис (отдельным файлом)",
"Хронометраж: не менее 8 серий",
"Идея проекта",
"Дримкаст героев",
"Референсы по визуалу, темпу, жанру",
"Целевая аудитория",
"Контакты"];


export default function Pitching() {
  const [email, setEmail] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    base44.entities.Logo.filter({ partner_type: "Pitching", is_active: true }, "order", 100).
    then(setPartners).
    catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-text">
      <UniversalNavbar sections={SECTIONS} />
      {/* HERO */}
      <section className="relative min-h-[60vh] flex flex-col justify-center py-24 overflow-hidden bg-black">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
            "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9ecd9b1f_IMG_0443.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center top"
          }} />
        
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "linear-gradient(rgba(249,209,72,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,209,72,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
        <div className="absolute w-[700px] h-[700px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 w-full text-center">
          <a href="/creators">
            <img
              src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/689b027c7_VidMK26_white-01_2-0.png"
              alt="VidMK26"
              className="h-12 md:h-16 w-auto mx-auto mb-8" />
            
          </a>

          <h1 className="font-display text-[clamp(32px,5.5vw,80px)] leading-[1] tracking-tight uppercase font-black mb-4">
            III опен-колл на <span className="text-primary">питчинг</span>
          </h1>
          <p className="font-display text-[clamp(16px,2vw,26px)] text-white/60 text-center mb-6 font-bold uppercase tracking-tight">
            Для сценаристов, авторов, режиссеров и продюсеров
          </p>
          

          

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center flex-wrap">
            <a
              href="#jury"
              onClick={(e) => {e.preventDefault();document.getElementById("jury")?.scrollIntoView({ behavior: "smooth" });}}
              className="border border-primary/40 text-primary font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-primary/10 transition-colors">
              Жюри питчинга
            </a>
            <div className="border border-white/20 text-white/60 font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider opacity-60">
              Питчинг завершен
            </div>
          </div>
        </div>
      </section>

      {/* NOMINALATIONS */}
      <section id="nominations" className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Номинации <span className="text-primary">питчинга</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {NOMINATIONS.map((nom, i) =>
            <div key={i} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:border-primary/40 transition-colors">
                <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-3 text-primary">
                  {nom.name}
                </h3>
                <p className="text-base text-white/65 leading-relaxed">{nom.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ПОБЕДИТЕЛИ */}
      <section className="py-16 md:py-20 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Результаты питчинга
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-10">
            Победители <span className="text-primary">питчинга</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Сериалы */}
            <div className="bg-[#0a0a0a] border border-primary/30 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">⭐️</span>
                <h3 className="font-display text-xl font-black uppercase tracking-tight text-primary">Сериалы</h3>
              </div>
              <ul className="space-y-3">
                {[
                  { title: '«Множитель»', author: 'Владимира Соломонова' },
                  { title: '«Авторазборка»', author: 'Эдуарда Павленко' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold">{item.title}</span>
                      <span className="text-white/50"> {item.author}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Шоу */}
            <div className="bg-[#0a0a0a] border border-primary/30 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">⭐️</span>
                <h3 className="font-display text-xl font-black uppercase tracking-tight text-primary">Шоу</h3>
              </div>
              <ul className="space-y-3">
                {[
                  { title: '«И снова "Да!"»', author: 'Елены Пантелеевой и Марии Цветковой' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold">{item.title}</span>
                      <span className="text-white/50"> {item.author}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ЦЕЛЬ ПИТЧИНГА */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Зачем это нужно
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-8">
            Цель <span className="text-primary">питчинга</span>
          </h2>
          <div className="max-w-[900px] space-y-6 text-base text-white/65 leading-relaxed">
            <p>
              Питчинг проводится с целью выявить новые имена среди креативных молодых авторов и дать возможность авторам реализовать свои идеи на одной из ведущих платформ или телеканалов.
            </p>
            <p>
              В прошлом году на VidMK25 прошёл питчинг в партнёрстве с Kino-Teatr.Ru. В номинации «Сериалы» выиграл проект «М.О.Д.О.», который наши партнёры взяли в разработку и довели до питчинга ИРИ.
            </p>
            <p>
              Этой весной ИРИ опубликовал список победителей конкурса в игровом и детском контенте. Общий объем финансирования, направленный на реализацию этих проектов в 2026–2027 годах, составил 5,1 млрд рублей на 35 проектов.
            </p>
            <p className="border-l-2 border-primary pl-4 italic text-white/55">
              «Питчинг прошёл комфортно, жюри — действующие специалисты индустрии. Я получил обратную связь. Спасибо VidMK, что заметили проект и дали возможность представить его индустрии.» — Дмитрий Кондратенко, режиссер и автор сценария проекта «М.О.Д.О.»
            </p>
          </div>
        </div>
      </section>

      {/* ЭТАПЫ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Этапы <span className="text-primary">проведения</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAGES.map((stage, i) =>
            <div key={i} className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/40 transition-colors relative">
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#7c3aed] text-white text-xs font-bold uppercase tracking-wider rounded-full">
                    Завершен
                  </div>
                <div className="font-display text-5xl font-black text-primary mb-3">{stage.num}</div>
                <h3 className="font-bold text-sm uppercase tracking-wider mb-2">{stage.title}</h3>
                <p className="text-xs text-white/50">{stage.desc}</p>
              </div>
            )}
          </div>

        </div>
      </section>



      {/* ШОР-ЛИСТ */}
      <section className="py-12 md:py-16 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-8">
            Шорт-<span className="text-primary">лист</span>
          </h2>
          
          <div className="space-y-10">
            {/* Сериалы */}
            <div>
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-8 text-primary">
                Номинация "Сериалы"
              </h3>
              <ul className="space-y-3">
                {[
                { title: '"Футбоголик"', author: 'Алексей Бормаш' },
                { title: '"Червь"', author: 'Алексей Зегаль' },
                { title: '"Малолетка. Судьба под вопросом"', author: 'Михаил Бородкин' },
                { title: '"Вперед и с песней"', author: 'Ирина Давыдова' },
                { title: '"Множитель"', author: 'Владимир Соломонов' },
                { title: '"ПШ"', author: 'Ряшенцев Евгений, Васильцов Вадим' },
                { title: '"Хулиган. Облако в штанах"', author: 'Артем Биркле, Максим Вакин' },
                { title: '"АВТОРАЗБОРКА"', author: 'Эдуард Павленко' },
                { title: '"Рой"', author: 'Евгений Ведров' },
                { title: '"Сироты 1812 Адамов"', author: 'Алексей Адамов' },
                { title: '"Дураки, дороги, волны"', author: 'Сергей Рой' },
                { title: '"Градский. Голос бунта"', author: 'Дмитрий Овчинников, Николай Шишкин' }].
                map((item, i) =>
                <li key={i} className="flex items-start gap-3 text-base text-white/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">{item.title}</span>
                      <span className="text-white/50"> {item.author}</span>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            {/* Шоу для телеканалов */}
            <div>
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-8 text-primary">
                Номинация "Шоу для телеканалов и платформ"
              </h3>
              <ul className="space-y-3">
                {[
                { title: '"Битва за Реальность"', author: 'Марат Хасаншин, Лилиана Гиниятова' },
                { title: '"Не бита не крашена"', author: 'Максим Решетников' },
                { title: '"И снова "Да"', author: 'Елень Пантелеева' },
                { title: '"Гонка по жизни"', author: 'Наталия Микрюкова' },
                { title: '"Сам такой"', author: 'Анатолий Ню' },
                { title: '"Пойми меня если сможешь"', author: 'Мария Алексеева' },
                { title: '"Питчинг"', author: 'Сергей Соколов' },
                { title: '"Земля открытий, Россия"', author: 'Елизавета Киселева' },
                { title: '"Атланты грядок"', author: 'Андрей Миклашевич' },
                { title: '"Бег за счастьем"', author: 'Элина Муратова' }].
                map((item, i) =>
                <li key={i} className="flex items-start gap-3 text-base text-white/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">{item.title}</span>
                      <span className="text-white/50"> {item.author}</span>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* СПИКЕРЫ */}
      <div id="jury">
        <PitchingSpeakers />
      </div>

      {/* ТРЕБОВАНИЯ */}
      <section className="py-20 md:py-28 bg-black">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
            Требования к <span className="text-primary">заявкам</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Shows */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8">
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-6 text-primary">
                Шоу для телеканалов
              </h3>
              <ul className="space-y-3">
                {SHOW_REQUIREMENTS.map((req, i) =>
                <li key={i} className="flex items-start gap-3 text-sm text-white/65">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                )}
              </ul>
            </div>

            {/* Series */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8">
              <h3 className="font-display text-2xl font-black uppercase tracking-tight mb-6 text-primary">
                Сериалы
              </h3>
              <ul className="space-y-3">
                {SERIES_REQUIREMENTS.map((req, i) =>
                <li key={i} className="flex items-start gap-3 text-sm text-white/65">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ПРИЁМ ЗАВЕРШЁН */}
      















      

      {/* РЕКЛАМА ФОРУМА */}
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9ecd9b1f_IMG_0443.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top"
        }} />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 text-center">
          <h2 className="font-display text-[clamp(32px,5vw,72px)] leading-[1.1] tracking-tight uppercase font-black mb-6">
            Приходи на <span className="text-primary">VIDMK27</span>
          </h2>
          <p className="text-xl text-white/70 max-w-[700px] mx-auto mb-8 leading-relaxed">
            Стань свидетелем питчинга и встреч самых амбициозных создателей контента с инвесторами и партнёрами.
          </p>
          

          
          <a
            href="/creators"
            className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors">УЗНАТЬ БОЛЬШЕ О ФОРУМЕ VIDMK27


          </a>
        </div>
      </section>

      {/* ПАРТНЁРЫ ПИТЧИНГА */}
      {partners.length > 0 &&
      <section className="py-16 md:py-20 bg-[#050505]">
          <div className="max-w-[1280px] mx-auto px-5 md:px-10">
            <h2 className="font-display text-[clamp(20px,2.5vw,36px)] leading-[1.05] tracking-tight uppercase font-black mb-10 text-center">
              Партнёры <span className="text-primary">питчинга</span>
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {partners.map((p) =>
            <a
              key={p.id}
              href={p.website_url || "#"}
              target={p.website_url ? "_blank" : undefined}
              rel="noopener noreferrer"
              className={`opacity-60 hover:opacity-100 transition-opacity ${p.name === "АНО 'ИРИ'" ? "scale-80" : ""}`}>

                  <img
                src={p.logo_url}
                alt={p.name}
                className="h-10 md:h-12 w-auto object-contain filter brightness-0 invert" />

                </a>
            )}
            </div>
          </div>
        </section>
      }

      {/* COLLABORATION */}
      <CollaborationSection />

      <Footer
        pageDescription="Питчинг VidMK26 — возможность реализовать свои идеи на ведущих телеканалах и платформах."
        pageLinks={[
        { label: "Номинации", href: "/pitching#nominations" },
        { label: "Жюри", href: "/pitching#jury" },
        { label: "Этапы проведения", href: "/pitching#jury" },
        { label: "Требования к заявкам", href: "/pitching#jury" },
        { label: "Место и время", href: "/pitching#venue" },
        { label: "Форум VidMK26", href: "/creators" }]
        } />
      
    </div>);

}