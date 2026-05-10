import React from "react";

const THEMES = [
  { num: "01", title: "AI-видеопроизводство в РФ", desc: "Sora, Runway, Kling, Veo, Pika — реальный стек продакшна 2026." },
  { num: "02", title: "Виртуальный продакшн и LED-волюм", desc: "Технология ICVFX, реальные площадки в РФ, кейсы съёмок." },
  { num: "03", title: "Сценарий: от логлайна до сериала", desc: "Сценарные комнаты, питчинг идей, разбор логлайнов от шоураннеров." },
  { num: "04", title: "Документалистика и Dok-сериалы", desc: "Рынок, питчинги, дистрибуция, копродукция." },
  { num: "05", title: "Reels-фабрика бренда", desc: "Как поставить производство 30+ рилсов в месяц без выгорания." },
  { num: "06", title: "YouTube как бизнес", desc: "Юнит-экономика канала, продюсер, команда, спонсоры." },
  { num: "07", title: "VK Видео: новая экономика", desc: "Монетизация, RPM, продвижение, переезд аудитории." },
  { num: "08", title: "Brand Integration 2.0", desc: "Как авторы и бренды пишут интеграции, которые не пролистывают." },
  { num: "09", title: "Производство рекламного ролика", desc: "Бриф → смета → съёмка → постпродакшн. Прозрачно, по этапам." },
  { num: "10", title: "Юридические аспекты видео", desc: "Авторское право, дипфейки, договоры с авторами, использование AI." },
  { num: "11", title: "Стриминг и онлайн-кинотеатры", desc: "KION, Кинопоиск, Premier, Okko — кому что продают и за сколько." },
  { num: "12", title: "Музыка в видео и саунд-дизайн", desc: "Лицензирование, AI-музыка, работа с композиторами." },
  { num: "13", title: "Цветокоррекция и грейдинг", desc: "DaVinci, look-development, LUT, AI-грейдинг — что реально работает." },
  { num: "14", title: "Мобильный продакшн", desc: "Что снимают на iPhone и Android, какие проекты выходят на ТВ." },
  { num: "15", title: "UGC и пользовательский контент", desc: "Как бренды и медиа работают с UGC, лицензирование, подбор." },
  { num: "16", title: "Подкасты и видеоподкасты", desc: "Студия, гости, продвижение, монетизация в РФ." },
  { num: "17", title: "Стримы и игровой контент", desc: "Twitch, VK Play, киберспорт, бренды и стримеры." },
  { num: "18", title: "Региональный продакшн", desc: "Как студии вне Москвы работают с федеральными брендами." },
  { num: "19", title: "Карьера и команды", desc: "HR, фриланс vs in-house, ставки, найм продюсеров и режиссёров." },
  { num: "20", title: "Дистрибуция короткого метра", desc: "Фестивали, питчинги, продажи, путь короткометражки." },
  { num: "21", title: "Деньги в видео-индустрии", desc: "Гранты, инвестиции, частные деньги, господдержка кино." },
  { num: "22", title: "Будущее видео: 2027", desc: "Куда движется индустрия — взгляд CEO, продюсеров и тех-визионеров." },
];

export default function KeyThemeSection() {
  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Ключевая тема форума
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-4">
          Кризис в индустрии.<br /><span className="text-primary">Меняемся вместе.</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[650px] leading-relaxed">
          Программа собрана из реальных запросов индустрии: что реально болит у создателей видео в 2026. Каждая тема — отдельная панель, мастер-класс или круглый стол.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {THEMES.map((t) => (
            <div key={t.num} className="bg-black px-6 py-4 flex items-start gap-5 hover:bg-white/5 transition-colors group">
              <span className="font-display text-xl text-primary/25 font-black group-hover:text-primary transition-colors w-10 shrink-0 mt-0.5">{t.num}</span>
              <div>
                <div className="font-display text-sm font-bold uppercase tracking-tight group-hover:text-primary transition-colors">{t.title}</div>
                <div className="text-xs text-white/40 mt-1 leading-relaxed">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}