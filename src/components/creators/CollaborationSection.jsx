import React, { useState } from "react";
import { Mail, Send } from "lucide-react";

const TABS = [
  {
    id: "infopartner",
    label: "Инфопартнёр",
    title: "Стать инфо-партнёром",
    contact: { name: "Анастасия Ботова", role: "Руководитель направления PR" },
    tg: "https://t.me/VidMK_support",
    email: "pr@vidmk.ru",
    desc: "Если у вас есть ресурсы, где готовы анонсировать VidMK26 и содействовать продвижению форума — напишите нам. За анонс предоставляем бесплатный билет и размещение на сайте в статусе «Инфопартнёр форума».",
    form: "https://t.me/VidMK_support",
  },
  {
    id: "speaker",
    label: "Стать спикером",
    title: "Стать спикером",
    contact: { name: "Алёна Алпатова", role: "Руководитель программного комитета" },
    tg: "https://t.me/VidMK_support",
    email: "program@vidmk.ru",
    desc: "Мы почти не принимаем внешние заявки на спикерство и не продаём места на сцене. Но если у вас сильный опыт и кейсы — готовы рассмотреть. Расскажите о себе, и, возможно, вы окажетесь на сцене VidMK26.",
    form: "https://t.me/VidMK_support",
  },
  {
    id: "blogger",
    label: "Я блогер",
    title: "Я блогер",
    contact: { name: "Анастасия Ботова", role: "Руководитель направления PR" },
    tg: "https://t.me/VidMK_support",
    email: "pr@vidmk.ru",
    desc: "Приглашаем к сотрудничеству блогеров от 2 000 подписчиков. Если есть ресурсы рассказать о форуме VidMK26 — оставьте заявку, мы свяжемся в ближайшее время.",
    form: "https://t.me/VidMK_support",
  },
  {
    id: "smi",
    label: "Аккредитация СМИ",
    title: "Аккредитация СМИ",
    contact: { name: "Анастасия Ботова", role: "Руководитель направления PR" },
    tg: "https://t.me/VidMK_support",
    email: "press@vidmk.ru",
    desc: "VidMK — масштабный форум, направленный на объединение специалистов и рост кино- и видеопродакшна России. Если у вас есть медийные ресурсы, где вы готовы рассказать о мероприятии — свяжитесь с нами.",
    form: "https://t.me/VidMK_support",
  },
  {
    id: "partner",
    label: "Коммерческое партнёрство",
    title: "Коммерческое партнёрство",
    contact: { name: "Анна Титова", role: "Партнёрские интеграции" },
    tg: "https://t.me/VidMK_support",
    tgLabel: "Telegram",
    email: "partners@vidmk.ru",
    phone: "+7 922 677-78-78",
    desc: "VidMK26 — самая масштабная площадка для продакшнов кино и видео. С ростом рынка контента растём и мы. Интеграция бренда позволит ярко заявить о лидерстве, получить сотни лидов и собрать обратную связь от лиц, принимающих решения.",
    form: "https://t.me/VidMK_support",
    mediakit: true,
  },
  {
    id: "investor",
    label: "Стать инвестором",
    title: "Стать инвестором",
    contact: { name: "Команда VidMK26", role: "Инвест-зал" },
    tg: "https://t.me/VidMK_support",
    email: "invest@vidmk.ru",
    desc: "Зал инвестиций — площадка, где продюсеры и создатели питчат проекты. Если вы рассматриваете инвестиции в кино, сериалы или видео-стартапы — приходите как инвестор.",
    form: "https://t.me/VidMK_support",
  },
  {
    id: "volunteer",
    label: "Волонтёр",
    title: "Стать волонтёром",
    contact: { name: "Команда VidMK26", role: "Координаторы волонтёров" },
    tg: "https://t.me/VidMK_support",
    email: "volunteer@vidmk.ru",
    desc: "200 волонтёров делают форум возможным. Помощь спикерам, регистрация, нетворкинг-зона, фото- и видеосъёмка. В обмен — бесплатное участие, фирменный мерч и нетворкинг с командой VidMK.",
    form: "https://t.me/VidMK_support",
  },
];

export default function CollaborationSection() {
  const [active, setActive] = useState("partner");
  const tab = TABS.find((t) => t.id === active);

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Сотрудничество
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3">
          Как <span className="text-primary">попасть</span> в команду VidMK26.
        </h2>
        <p className="text-base text-white/50 mb-8 max-w-[600px]">
          Семь форматов сотрудничества — от спикерства до коммерческого партнёрства. Выбирайте, что вам ближе, и пишите ответственному.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-colors ${
                active === t.id
                  ? "bg-primary text-black"
                  : "border border-white/20 text-white/60 hover:border-white/40 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        {tab && (
          <div className="bg-white rounded-2xl p-8 text-black grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="font-display text-3xl font-black uppercase tracking-tight mb-4">{tab.title}</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold text-black/40">ФО</div>
                <div>
                  <div className="font-bold text-sm">{tab.contact.name}</div>
                  <div className="text-xs text-black/50">{tab.contact.role}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                <a href={tab.tg} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-4 py-2 rounded-full hover:bg-yellow-300 transition-colors">
                  <Send className="w-3.5 h-3.5" /> Telegram
                </a>
                <span className="inline-flex items-center gap-1.5 border border-black/20 text-black/60 text-xs px-3 py-2 rounded-full">
                  <Mail className="w-3.5 h-3.5" /> {tab.email}
                </span>
                {tab.phone && (
                  <span className="inline-flex items-center gap-1.5 border border-black/20 text-black/60 text-xs px-3 py-2 rounded-full">{tab.phone}</span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-black/60 leading-relaxed">{tab.desc}</p>
              <div className="flex flex-wrap gap-3">
                <a href={tab.form} target="_blank" rel="noopener noreferrer"
                  className="bg-primary text-black font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-yellow-300 transition-colors">
                  Оставить заявку
                </a>
                {tab.mediakit && (
                  <a href="https://vidmk.ru/mediakit" target="_blank" rel="noopener noreferrer"
                    className="border border-black/20 text-black font-bold text-sm px-6 py-3 rounded-full uppercase tracking-wider hover:bg-black/5 transition-colors">
                    Скачать медиа-кит
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}