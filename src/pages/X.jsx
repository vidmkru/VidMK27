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

function Row({ emoji, title, sub, badge, badgeTime, href, highlight, children }) {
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
        <div className="px-3.5 pb-3.5 pl-[60px] text-[12px] text-white/55 leading-relaxed border-t border-white/[0.05]">
          {children}
        </div>
      )}
    </div>
  );
}

function ExpandBody({ text, btnText, btnHref }) {
  return (
    <div className="mt-1">
      <p className="mb-2.5">{text}</p>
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

function Group({ children, accent }) {
  return (
    <div className={`rounded-[18px] overflow-hidden border ${accent ? "border-primary/20" : "border-white/[0.08]"}`} style={{ background: "#161616" }}>
      {children}
    </div>
  );
}

export default function X() {
  return (
    <div className="min-h-screen flex flex-col items-center font-text" style={{ background: "#0b0b0b" }}>
      <div className="w-full max-w-[480px]">

        {/* TOP */}
        <div className="px-4 pt-14 pb-0">
          {/* HERO */}
          <div
            className="rounded-3xl p-[18px] border border-primary/18 mb-0"
            style={{
              background: "radial-gradient(120% 80% at 0% 0%, rgba(255,204,36,.22), transparent 60%), radial-gradient(140% 100% at 100% 100%, rgba(255,204,36,.10), transparent 60%), linear-gradient(160deg, #1a1605, #0e0e0e 60%)",
              borderColor: "rgba(255,204,36,.18)"
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="font-display font-black text-[22px] tracking-tight leading-none text-white">
                VidMK<span className="text-primary">26</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-primary rounded-full text-[10px] tracking-[.12em] uppercase text-primary font-bold" style={{ background: "rgba(255,204,36,.08)" }}>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-primary"
                  style={{ boxShadow: "0 0 8px #FFCC24", animation: "pulse-dot 1.6s infinite" }}
                />
                идёт сейчас
              </div>
            </div>
            <div className="font-display font-extrabold text-[18px] leading-[1.15] mt-3.5 mb-1 uppercase tracking-tight text-white">
              29–30 мая · <span className="text-primary">Soluxe Hotel</span><br />Москва
            </div>
            <div className="text-[12px] text-white/55 leading-[1.4]">
              Главная страница участника. Всё, что нужно на форуме — в одном месте.
            </div>
          </div>
        </div>

        {/* SCROLL CONTENT */}
        <div className="px-4 pb-10 flex flex-col gap-[18px] mt-[18px]">

          {/* QUICK ACCESS */}
          <div>
            <SecLabel text="Быстрый доступ" />
            <div className="grid grid-cols-2 gap-2.5 mt-1">
              {/* Full-width yellow card */}
              <a
                href="https://rasp.vidmk.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 relative rounded-[18px] p-3.5 min-h-[108px] flex flex-col justify-between no-underline text-black active:scale-[.98] transition-transform"
                style={{ background: "linear-gradient(135deg, #FFCC24 0%, #f0a500 100%)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[.12em] uppercase opacity-60">Расписание · 29–30 мая</span>
                  <span className="text-[9px] font-black tracking-[.1em] uppercase px-1.5 py-0.5 rounded-[6px] bg-black text-primary">NEW</span>
                </div>
                <div>
                  <div className="font-display font-black text-[22px] leading-none uppercase tracking-tight mt-2">Программа форума</div>
                  <div className="text-[11px] opacity-65 mt-1">8 залов · 200+ спикеров · по минутам</div>
                </div>
                <div className="absolute right-3 bottom-3 w-[26px] h-[26px] rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,.18)" }}>
                  <ArrowRight size={12} />
                </div>
              </a>
              {/* Чат форума */}
              <a
                href="https://t.me/+WR2xOkyY4EbLQ7G6"
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-[18px] p-3.5 min-h-[108px] flex flex-col justify-between no-underline text-white border border-white/[0.08] active:scale-[.98] transition-transform"
                style={{ background: "#161616" }}
              >
                <span className="text-[10px] font-bold tracking-[.12em] uppercase text-white/40">Telegram</span>
                <div>
                  <div className="font-display font-black text-[17px] leading-none uppercase tracking-tight mt-2">Чат форума</div>
                  <div className="text-[11px] text-white/45 mt-1">Нетворкинг 24/7</div>
                </div>
                <div className="absolute right-3 bottom-3 w-[26px] h-[26px] rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,.08)" }}>
                  <ArrowRight size={12} />
                </div>
              </a>
              {/* Afterparty */}
              <a
                href="https://2026.vidmk.ru#afterparty"
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-[18px] p-3.5 min-h-[108px] flex flex-col justify-between no-underline text-white border border-white/[0.08] active:scale-[.98] transition-transform"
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
                  <ArrowRight size={12} />
                </div>
              </a>
            </div>
          </div>

          {/* PITCHING */}
          <div>
            <SecLabel text="Питчинг" />
            <Group accent>
              <Row emoji="⚡" title="Питчинг VidMK26" sub="Зал питчинга · подать проект" badge="NEW" href="/pitching" highlight />
            </Group>
          </div>

          {/* ON FORUM */}
          <div>
            <SecLabel text="На форуме" />
            <Group>
              <Row emoji="🗺" title="Карта форума" sub="Soluxe Hotel · несколько этажей">
                <ExpandBody
                  text="Soluxe Hotel Moscow, ул. Вильгельма Пика, 16. Форум занимает несколько этажей."
                  btnText="Открыть в картах"
                  btnHref="https://yandex.ru/maps/-/CPgYyAkr"
                />
              </Row>
              <Row emoji="👥" title="Нетворкинг" sub="Зона знакомств между сессиями">
                <ExpandBody
                  text="Специальная зона нетворкинга — знакомьтесь с продакшнами, брендами, блогерами и инвесторами между сессиями."
                  btnText="Подробнее"
                  btnHref="https://2026.vidmk.ru"
                />
              </Row>
              <Row emoji="🎉" title="Afterparty · 29 мая" sub="Барбекю · спикеры · 500 гостей" badgeTime="20:00">
                <ExpandBody
                  text="Закрытая вечеринка после первого дня форума. Барбекю-формат, спикеры, партнёры, 500 гостей. New Media."
                  btnText="Докупить билет"
                  btnHref="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                />
              </Row>
              <Row emoji="🍽" title="Где поесть" sub="Кейтеринг и зона питания · 1 этаж">
                <ExpandBody text="Кейтеринг: кофе, перекусы и обеды. Зона питания на первом этаже. PRO и VIP — отдельная зона с расширенным меню." />
              </Row>
            </Group>
          </div>

          {/* FORUM OPTIONS */}
          <div>
            <SecLabel text="Опции форума" />
            <Group>
              <Row emoji="🎥" title="Прожарка видео" sub="Разбор ваших роликов в прямом эфире">
                <ExpandBody text="Топовые эксперты разбирают ваши ролики в прямом эфире. Жёстко, честно, полезно." />
              </Row>
              <Row emoji="🎁" title="Розыгрыш призов" sub="В финале каждого дня">
                <ExpandBody text="В финале каждого дня — розыгрыш призов от партнёров VidMK26. Обязательное условие — присутствие в зале." />
              </Row>
              <Row emoji="🏆" title="Челлендж «Плати по миру»" sub="Видео о необычных способах оплаты">
                <ExpandBody
                  text="Снимите видео о необычном способе оплаты за рубежом. Лучшие выйдут в эфир на VidMK26."
                  btnText="Участвовать"
                  btnHref="https://vidmk.ru"
                />
              </Row>
            </Group>
          </div>

          {/* ONLINE & RECORDINGS */}
          <div>
            <SecLabel text="Онлайн и записи" />
            <Group>
              <Row emoji="📺" title="Смотреть онлайн-эфир" sub="platform.vidmk.ru" href="https://platform.vidmk.ru" />
              <Row emoji="⭐" title="Ваши фото с форума" sub="Фотоальбом" href="https://vidmk.ru" />
            </Group>
          </div>

          {/* CHANNELS */}
          <div>
            <SecLabel text="Каналы и ресурсы" />
            <Group>
              <Row emoji="✈️" title="Чат форума" sub="Нетворкинг участников" href="https://t.me/+WR2xOkyY4EbLQ7G6" />
              <Row emoji="✈️" title="Канал VidMK" sub="@vidmkru" href="https://t.me/vidmkru" />
              <Row emoji="✈️" title="Денис Мищенко" sub="@lv_denis_book" href="https://t.me/lv_denis_book" />
              <Row emoji="⭐" title="Проекты VidMK" sub="Экосистема" href="https://2026.vidmk.ru#ecosystem" />
            </Group>
          </div>

          {/* NEXT FORUM */}
          <div>
            <SecLabel text="Следующий форум" />
            <Group>
              <Row emoji="⚡" title="VidMK27 — уже в разработке" sub="Заявка на участие · спикеры · партнёры">
                <ExpandBody
                  text="Хотите участвовать со стендом, выступить или стать партнёром? Оставьте заявку сейчас."
                  btnText="Заявка на VidMK27"
                  btnHref="https://vidmk.ru"
                />
              </Row>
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