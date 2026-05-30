import React, { useState } from "react";

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ArrowRight({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function SecLabel({ text }) {
  return (
    <div className="flex items-center gap-2.5 px-1 my-1.5">
      <span className="font-display font-bold text-[10px] tracking-[.18em] uppercase text-primary">{text}</span>
      <span className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(255,204,36,.4), transparent)" }} />
    </div>
  );
}

function Row({ emoji, title, sub, badge, badgeTime, href, highlight, onClick, children }) {
  const [open, setOpen] = useState(false);
  const isLink = !!href && !children;
  const isExternal = href && (href.startsWith("http") || href.startsWith("tg"));

  const inner = (
    <>
      <div className={`w-[34px] h-[34px] rounded-[10px] flex items-center justify-center text-base flex-shrink-0 ${highlight ? "bg-primary" : "bg-[#1f1f1f]"} ${emoji === "⚡" && highlight ? "" : ""}`}>
        {emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] font-semibold leading-tight flex items-center gap-2 flex-wrap">
          {title}
          {badge && <span className="text-[9px] font-black tracking-[.08em] uppercase px-1.5 py-0.5 rounded-[5px] bg-primary text-black">{badge}</span>}
          {badgeTime && <span className="text-[9px] font-black tracking-[.08em] uppercase px-1.5 py-0.5 rounded-[5px] bg-white/10 text-white">{badgeTime}</span>}
        </div>
        {sub && <div className="text-[11px] text-white/55 mt-0.5 truncate">{sub}</div>}
      </div>
      <div className="text-white/35 flex-shrink-0" style={{ transition: "transform .2s", transform: children && open ? "rotate(90deg)" : "rotate(0deg)" }}>
        <ChevronRight />
      </div>
    </>
  );

  if (isLink) {
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel="noopener noreferrer"
        onClick={onClick}
        className={`flex items-center gap-3 px-3.5 py-3 text-white no-underline border-t border-white/[0.08] first:border-t-0 transition-colors active:bg-white/[0.03] ${highlight ? "bg-gradient-to-r from-primary/10 to-transparent" : ""}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        className={`w-full flex items-center gap-3 px-3.5 py-3 text-white border-t border-white/[0.08] first:border-t-0 transition-colors active:bg-white/[0.03] text-left ${highlight ? "bg-gradient-to-r from-primary/10 to-transparent" : ""}`}
      >
        {inner}
      </button>
      {open && children && (
        <div className="px-3.5 pb-3.5 pl-[30px] text-[12px] text-white/55 leading-relaxed border-t border-white/[0.05]">
          {children}
        </div>
      )}
    </div>
  );
}

function ExpandBody({ text, btnText, btnHref }) {
  const paragraphs = text.split('\n\n').filter(Boolean);
  return (
    <div className="mt-1">
      {paragraphs.map((p, i) => (
        <p key={i} className="mb-2.5">{p}</p>
      ))}
      {btnText && (
        <a
          href={btnHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-[12px] px-3.5 py-2 rounded-full no-underline"
        >
          {btnText} <ArrowRight size={11} />
        </a>
      )}
    </div>
  );
}

function AfterpartyCard({ open, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="relative rounded-[18px] p-3.5 min-h-[108px] w-full flex flex-col justify-between text-white border border-white/[0.08] active:scale-[.98] transition-transform text-left"
      style={{ background: "#161616" }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[.12em] uppercase text-white/40">29 мая</span>
        <span className="text-[9px] font-black tracking-[.1em] uppercase px-1.5 py-0.5 rounded-[6px] bg-primary text-black">20:00</span>
      </div>
      <div>
        <div className="font-display font-black text-[17px] leading-none uppercase tracking-tight mt-2">Afterparty</div>
        <div className="text-[11px] text-white/45 mt-1">Закрытая вечеринка</div>
      </div>
      <div className="absolute right-3 bottom-3 w-[26px] h-[26px] rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,.08)" }}>
        <ArrowRight size={12} style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .2s" }} />
      </div>
    </button>
  );
}

function AfterpartyExpanded() {
  return (
    <div className="rounded-[18px] border border-white/[0.08] px-4 py-4 text-[12px] text-white/60 leading-relaxed flex flex-col gap-3" style={{ background: "#161616" }}>
      <p className="text-white/80">Закрытая вечеринка со спикерами после первого дня форума. Барбекю формат, вкусная еда, разные напитки, негромкая музыка. Спикеры и партнёры форума. 500 гостей эксклюзивно.</p>
      <p>29 мая · 20:00 · <a href="https://yandex.ru/maps/-/CPwkZR~Z" target="_blank" rel="noopener noreferrer" className="text-primary underline">New Media</a> (15 мин пешком)</p>
      <p>Вход по пригласительным. Входит в билет <span className="text-white/80 font-semibold">VIP</span>. В билетах <span className="text-white/80 font-semibold">Standart</span> и <span className="text-white/80 font-semibold">PRO</span> можно докупить за <span className="text-primary font-semibold">4 500 ₽</span>.</p>
      <a
        href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-[12px] px-4 py-2.5 rounded-full no-underline self-start"
      >
        Докупить опцию <ArrowRight size={11} />
      </a>
    </div>
  );
}

function Group({ children, accent }) {
  return (
    <div className={`rounded-[18px] overflow-hidden border ${accent ? "border-primary/20" : "border-white/[0.08]"}`} style={{ background: "#161616" }}>
      {children}
    </div>
  );
}

function MapModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-[480px] rounded-t-[24px] overflow-hidden pb-safe"
        style={{ background: "#161616" }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-white/[0.08]">
          <span className="font-display font-black text-[15px] uppercase tracking-tight text-white">Карта форума</span>
          <button onClick={onClose} className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white" style={{ background: "rgba(255,255,255,.08)" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div className="text-[11px] text-white/40 px-4 py-2">Soluxe Hotel Moscow · несколько этажей</div>
        <img
          src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/3ed2cd3b2_image.png"
          alt="Карта форума"
          className="w-full block"
        />
      </div>
    </div>
  );
}

export default function X() {
  const [afterpartyOpen, setAfterpartyOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col items-center font-text" style={{ background: "#0b0b0b" }}>
      {mapOpen && <MapModal onClose={() => setMapOpen(false)} />}
      <div className="w-full max-w-[480px]">



        {/* SCROLL CONTENT */}
        <div className="px-4 pb-10 flex flex-col gap-[18px] mt-[18px]">

          {/* QUICK ACCESS */}
          <div>
            <SecLabel text="Быстрый доступ" />
            <div className="flex flex-col gap-2.5 mt-1">
              {/* Full-width yellow card */}
              <a
                href="https://rasp.vidmk.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-[18px] p-3.5 min-h-[108px] flex flex-col justify-between no-underline text-black active:scale-[.98] transition-transform"
                style={{ background: "linear-gradient(135deg, #FFCC24 0%, #f0a500 100%)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[.12em] uppercase opacity-60">Расписание · 29–30 мая</span>
                </div>
                <div>
                  <div className="font-display font-black text-[22px] leading-none uppercase tracking-tight mt-2">Программа форума</div>
                  <div className="text-[11px] opacity-65 mt-1">Можно составлять свое избранное</div>
                </div>
                <div className="absolute right-3 bottom-3 w-[26px] h-[26px] rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,.18)" }}>
                  <ArrowRight size={12} />
                </div>
              </a>
              {/* 2-column row */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* Оценить спикера */}
                <a
                  href="https://platform.vidmk.ru/forum-vote"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative rounded-[18px] p-3.5 min-h-[108px] flex flex-col justify-between no-underline text-white border border-white/[0.08] active:scale-[.98] transition-transform"
                  style={{ background: "#161616" }}
                >
                  <span className="text-[10px] font-bold tracking-[.12em] uppercase text-white/40">Форум</span>
                  <div>
                    <div className="font-display font-black text-[17px] leading-none uppercase tracking-tight mt-2">Оценить спикера</div>
                    <div className="text-[11px] text-white/45 mt-1">Честно оцените выступление, нам важно ваше мнение</div>
                  </div>
                  <div className="absolute right-3 bottom-3 w-[26px] h-[26px] rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,.08)" }}>
                    <ArrowRight size={12} />
                  </div>
                </a>
                {/* VidMK27 */}
                <a
                  href="https://events.nethouse.ru/buy_tickets/164738"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative rounded-[18px] p-3.5 min-h-[108px] flex flex-col justify-between no-underline text-white border border-white/[0.08] active:scale-[.98] transition-transform"
                  style={{ background: "#161616" }}
                >
                  <span className="text-[10px] font-bold tracking-[.12em] uppercase text-white/40">Следующий форум</span>
                  <div>
                    <div className="font-display font-black text-[17px] leading-none uppercase tracking-tight mt-2">VidMK27</div>
                    <div className="text-[11px] text-white/45 mt-1">Предпродажа · 100% возврат</div>
                  </div>
                  <div className="absolute right-3 bottom-3 w-[26px] h-[26px] rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,.08)" }}>
                    <ArrowRight size={12} />
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* ON FORUM */}
          <div>
            <SecLabel text="На форуме" />
            <Group>
              <Row emoji="🗺" title="Карта форума" sub="Soluxe Hotel · несколько этажей" href="#" onClick={e => { e.preventDefault(); setMapOpen(true); }} />

              <Row emoji="🎓" title="Менторская" sub="Личные консультации от спикеров, с 13:00" badge="PRO" badgeTime="VIP">
                <ExpandBody text="Мы пригласили владельцев продакшнов для личных консультаций по вашим запросам. Управление, лидогенерация, продуктовая линейка, ценообразование.

Слот 13–15:
⚪ Алла Хомичук (предприниматель, продюсер полного цикла, AI продюсер)
⚪ Катя Теледжина (режиссёр кино и рекламы, выход из творческого кризиса)
⚪ Виктор Нишерет (бизнес психолог, куратор менторской)

Слот 15–17:
⚪ Анна Хлебникова (продюсер, ментор, предприниматель)
⚪ Татьяна Рогачева (система в видео продакшене, ценообразование)
⚪ Сергей Архангельский (YouTube)
⚪ Виктор Нишерет (бизнес психолог, куратор менторской)

Слот 17–19:
⚪ Мария Артемова (продюсер, управление творческими командами)
⚪ Татьяна Рогачева (система в видео продакшен, ценообразование)
⚪ Сергей Архангельский (YouTube)
⚪ Анна Хлебникова (продюсер, ментор, предприниматель)" />
              </Row>

              <Row emoji="🎥" title="Прожарка видео" sub="Разбор ваших роликов в прямом эфире">
                <ExpandBody text="Спикеры смотрят ваши видео и дают свои комментарии. Зона прожарки находится в левом крыле 3 этажа.

29 мая:

12:00 KSART MEDIA — Кирилл Савицкий, Владимир Сороко

14:00 MAYD PRODUCTION — Леонид Майданик, Семен Оганов, Тимур Зайнуллин

16:00 HEADS — Роман Амслер, Кирилл Дренясов, Кира Ван

30 мая:

12:00 Илья Ермол, Дмитрий Трунов

14:00 «Громкие Рыбы», Metafora Films — Тимур Исмаев, Теймур Ибрагимов, Анна Котляр, Сергей Ковыляев

16:00 Steklo production — Михаил Пашкульский, Артем Литвиненко" />
              </Row>

              <Row emoji="🍽" title="Где поесть" sub="Кейтеринг и зона питания">
                <ExpandBody text="Для тех, кто купил заранее Обед в отеле — время обеда с 14:00 до 16:00. Расположение: 2 этаж по центру.

Обеды можно докупить на Регистрации на 1 этаже, стойка VIP.

Обширный фудкорт находится на 3 этаже ТЦ Ботаника (слева от отеля через дорогу).

На фудкорте индийская кухня Расои Точка даёт −10% по бейджу VidMK." />
              </Row>
            </Group>
          </div>

          {/* NETWORKING OPTIONS */}
          <div>
            <SecLabel text="Нетворкинг на форуме" />
            <Group>
              <Row emoji="🤝" title="Организованный нетворкинг" sub="30 мая · Зал 4 · 2 этаж левое крыло">
                <ExpandBody
                  text="30 мая возле Зала 4 в левом крыле 2 этажа будет организованный нетворкинг. Записаться важно заранее."
                  btnText="Записаться"
                  btnHref="https://forms.yandex.ru/u/6a18425002848f777e5677b1/"
                />
              </Row>
              <Row emoji="🎁" title="Розыгрыш подарков" sub="iPhone 17 Pro и девайсов">
                <ExpandBody text="На обратной стороне ваших бейджей есть лого. Необходимо собрать все стикеры и получить возможность участвовать в финале форума розыгрыше подарков от партнёра, среди которых iPhone 17 Pro. Регистрация собранных лого на стойке HoV на 3 этаже справа от эскалатора." />
              </Row>
              <Row emoji="📌" title="Доска для визиток" sub="2 этаж · вакансии и контакты">
                <ExpandBody text="На 2 этаже доски с вакансиями и визитками. Размещайте свои возможности и запросы." />
              </Row>
              <Row emoji="📱" title="Визитки на экранах с QR" sub="Ваш профиль на экранах форума">
                <ExpandBody
                  text="На территории форума находится экраны, которые показывают ваши профили с возможностью сохранения контакта — наводите на QR-код. Для PRO входит в стоимость. Для всех других типов билетов можно оформить дополнительно на условиях подписки на платформу VidMK 900 рублей. Оформление на зоне регистрации, 1 этаж, вип стойка или на стойке HoV 3 этаж."
                  btnText="Оформить в поддержке"
                  btnHref="https://t.me/VidMK_support"
                />
              </Row>
              <Row emoji="💗" title="Лав-браслеты" sub="Романтические знакомства">
                <ExpandBody text="Все, кто с розовыми браслетами — открыты для романтических знакомств. Возьмите браслет на зоне регистрации или стойке клуба HoV на 3 этаже справа." />
              </Row>
            </Group>
          </div>

          {/* ONLINE & RECORDINGS */}
          <div>
            <SecLabel text="Онлайн и записи" />
            <Group>
              <Row emoji="📺" title="Смотреть онлайн-эфир" sub="platform.vidmk.ru" href="https://platform.vidmk.ru" />
              <Row emoji="⭐" title="Ваши фото с форума" sub="Фотоальбом">
                <div className="mt-1 text-[12px] text-white/60 leading-relaxed">
                  <p className="mb-3">Вы можете найти себя через функцию "Люди на фото"</p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="https://foto.vidmk.ru/disk/vidmk26-1-den-0j52hq"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-[11px] px-3 py-1.5 rounded-full no-underline"
                    >
                      1 день <ArrowRight size={10} />
                    </a>
                    <a
                      href="https://foto.vidmk.ru/disk/vidmk26-2-den-qdrtnx"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-[11px] px-3 py-1.5 rounded-full no-underline"
                    >
                      2 день <ArrowRight size={10} />
                    </a>
                  </div>
                </div>
              </Row>
            </Group>
          </div>

          {/* CHANNELS */}
          <div>
            <SecLabel text="Каналы и ресурсы" />
            <Group>
              <Row emoji="✈️" title="Чат форума" sub="Нетворкинг участников" href="https://t.me/+WR2xOkyY4EbLQ7G6" />
              <Row emoji="✈️" title="Канал VidMK" sub="Здесь самые свежие новости" href="https://t.me/vidmkru" />
              <Row emoji="✈️" title="Денис Мищенко" sub="@lv_denis_book" href="https://t.me/lv_denis_book" />
              <Row emoji="⭐" title="Проекты VidMK" sub="Экосистема">
                <div className="mt-1 flex flex-col gap-2">
                  {[
                    { name: "Клуб продакшенов HoV", desc: "Закрытый клуб для продакшн-компаний", url: "https://hov.pro" },
                    { name: "SKILLOUT хакатон", desc: "Турнир генеративного контента", url: "https://skillout.pro" },
                    { name: "НРАВКИ", desc: "Честная премия медиа", url: null },
                    { name: "Хаб AI креаторов", desc: "Профессиональная сеть AI-креаторов", url: "https://hub.skillout.pro" },
                    { name: "Вечеринки RESET", desc: "Серия индустриальных вечеринок", url: "https://vidmk.ru/reset" },
                    { name: "Образовательная платформа", desc: "Архив записей всех лекций VidMK", url: "https://platform.vidmk.ru" },
                  ].map((p) => (
                    <div key={p.name} className="flex items-center justify-between gap-2 py-1.5 border-b border-white/[0.06] last:border-b-0">
                      <div>
                        <div className="text-[12px] font-semibold text-white/80">{p.name}</div>
                        <div className="text-[11px] text-white/40">{p.desc}</div>
                      </div>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 text-primary">
                          <ArrowRight size={12} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </Row>
            </Group>
          </div>

          {/* NEXT FORUM */}
           <div>
             <SecLabel text="Следующий форум" />
             <Group>
               <Row emoji="⚡" title="VidMK27 — предпродажа открыта" sub="Билеты по самой низкой цене. Возможность 100% возврата" href="https://events.nethouse.ru/buy_tickets/164738" />
             </Group>
           </div>

          {/* SUPPORT */}
          <div>
            <SecLabel text="Поддержка" />
            <Group>
              <Row emoji="📞" title="Поддержка форума" sub="@VidMK_support · круглосуточно" href="https://t.me/VidMK_support" />
            </Group>
          </div>

          {/* FOOTER */}
          <div className="text-center text-[10px] tracking-[.1em] uppercase pt-1" style={{ color: "rgba(255,255,255,.38)" }}>
            <span style={{ color: "rgba(255,255,255,.55)", fontWeight: 600 }}>VidMK26</span> · 29–30 мая 2026 · Soluxe Hotel Moscow
          </div>

        </div>
      </div>
    </div>
  );
}