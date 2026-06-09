import React, { useState } from "react";
import { Mail, Send, Globe } from "lucide-react";

const TABS = [
  {
    id: "infopartner",
    label: "СМИ и Инфопартнёры",
    title: "СМИ и Инфопартнёры",
    contact: { name: "Анастасия Ботова", role: "Руководитель направления PR" },
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e3e95ebad_image.png",
    tg: "https://t.me/Peccha",
    email: "anabot@internet.ru",
    desc: "VidMK26 — крупнейший форум для профессионалов кино и видео в России. Мы открыты к партнёрству с медиа, каналами и изданиями, которые разделяют наши ценности. Если у вас есть ресурсы, на которых вы готовы анонсировать VidMK26 и содействовать продвижению форума — напишите нам. За публикацию предоставляем бесплатный билет и размещение на сайте в статусе «Инфопартнёр форума».\n\nДля аккредитации на форум пришлите на указанную почту название СМИ с активной ссылкой, ФИО редактора/корреспондента, данные техники (при необходимости) и контакты для связи.",
    form: "https://t.me/Peccha",
  },
  {
    id: "speaker",
    label: "Стать спикером",
    title: "Стать спикером",
    contact: { name: "Алёна Алпатова", role: "Руководитель программного комитета" },
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ef9da2654_image.png",
    tg: "https://t.me/Alena_Magission",
    email: "info@vidmk.ru",
    desc: "Мы практически не принимаем заявки на спикерство. Однако если у вас сильный опыт и кейсы — готовы рассмотреть. Расскажите о себе, и, возможно, вы окажетесь на сцене VidMK26. В зале Брендов продакшены могут презентовать кейс на коммерческих условиях.",
    form: "https://t.me/Alena_Magission",
  },
  {
    id: "blogger",
    label: "Я блогер",
    title: "Я блогер",
    contact: { name: "Мария Жилина", role: "Руководитель направления блогеров" },
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/3ad2c4549_image.png",
    tg: "https://t.me/trostnikovaya_fleita",
    email: "info@vidmk.ru",
    desc: "Приглашаем к сотрудничеству блогеров. Рассказывайте о своих ожиданиях форума VidMK26, приходите развиваться и делать контент. Оставляйте заявку или пишите в TG.",
    form: "https://t.me/trostnikovaya_fleita",
  },

  {
    id: "partner",
    label: "Коммерческое партнёрство",
    title: "Коммерческое партнёрство",
    contact: { name: "Анна Титова", role: "Партнёрские интеграции" },
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/7234f599e_image.png",
    tg: "https://t.me/annya_yana",
    email: "partners@vidmk.ru",
    phone: "+7 922 677-78-78",
    desc: "VidMK26 — самая масштабная площадка для продакшнов кино и видео в России. Интеграция бренда позволит ярко заявить о лидерстве, получить сотни лидов и продвинуть бренд.",
    form: "https://t.me/annya_yana",
    mediakit: true,
  },
  {
    id: "investor",
    label: "Инвестору",
    title: "Инвестору",
    contact: { name: "Денис Мищенко", role: "Основатель экосистемы VidMK" },
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/74063f8c4_image.png",
    tg: "https://t.me/lv_denis",
    email: "denis@lvpro.ru",
    phone: "+7 978 815 84 00",
    desc: "Форум VidMK26 является флагманским проектом медиаэкосистемы, в которую входит бизнес-клуб HoV, серия AI хакатонов SKILLOUT и IT решения для рынка кино и видео. Наша миссия - развитие имиджа страны в мире, через развитие индустрии кино и видео. Если вы разделяете наши ценности, мы будем рады обсудить возможные уровни сотрудничества.",
    form: "https://t.me/lv_denis",
  },
  {
    id: "community",
    label: "Сообщества",
    title: "Бизнес клубам и сообществам",
    contact: { name: "Ираклий Цезаров", role: "Партнёрские сообщества и объединения" },
    photo: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/aef138fcb_image.png",
    tg: "https://t.me/IrakliCezarov",
    email: "MediaAlliance@vidmk.ru",
    phone: "+7 926 165 4162",
    desc: "На форуме состоится закрытая встреча лидеров сообществ. Бизнес-клубы, индустриальные объединения, различные ассоциации, инвестиционные клубы. Цель встречи — обмен медиаресурсами среди комьюнити, сотрудничество и создание общих спецпроектов. Оставляйте заявку для участия в собрании.",
    form: "https://t.me/IrakliCezarov",
  },
  {
    id: "volunteer",
    label: "Волонтёрам",
    title: "Стать волонтёром",
    contact: { name: "Команда VidMK26", role: "Координаторы волонтёров" },
    tg: "https://t.me/VidMK_support",
    email: "info@vidmk.ru",
    desc: "100 волонтёров делают форум возможным. Помощь спикерам, регистрация, нетворкинг-зона, фото- и видеосъёмка. В обмен — бесплатное участие, мерч, подпись документов прохождения практики, записи видео всех лекций, доступ к лицам проекта и ценный опыт на проекте мечты!",
    form: "https://t.me/VidMK_support",
    useIcon: true,
  },
];

export default function CollaborationSection() {
  const [active, setActive] = useState("blogger");
  const tab = TABS.find((t) => t.id === active);

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Сотрудничество
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3">
          Как <span className="text-primary">попасть</span> в команду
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
                <div className="w-16 h-16 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold text-black/40 shrink-0 overflow-hidden">
                  {tab.useIcon ? (
                    <Globe className="w-8 h-8 text-black/40" />
                  ) : tab.photo ? (
                    <img src={tab.photo} alt={tab.contact.name} className="w-full h-full object-cover" />
                  ) : (
                    "ФО"
                  )}
                </div>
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
              <div className="flex flex-col gap-3">
                {tab.desc.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-black/60 leading-relaxed">{para}</p>
                ))}
              </div>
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