import React, { useState } from "react";
import { ExternalLink, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

// Tile types: "link" (direct href) or "expand" (shows content below)
const TILES = [
  {
    id: "schedule",
    type: "link",
    href: "https://rasp.vidmk.ru",
    label: "РАСПИСАНИЕ · 29–30 МАЯ",
    title: "ПРОГРАММА ФОРУМА",
    sub: "8 залов · 200+ спикеров · по минутам",
    badge: "NEW",
    accent: true, // yellow background
    size: "full",
  },
  {
    id: "chat",
    type: "link",
    href: "https://t.me/+WR2xOkyY4EbLQ7G6",
    label: "TELEGRAM",
    title: "ЧАТ ФОРУМА",
    sub: "Нетворкинг 24/7",
    size: "half",
  },
  {
    id: "afterparty",
    type: "expand",
    label: "29 МАЯ",
    title: "AFTERPARTY",
    sub: "Закрытая вечеринка",
    badge: "20:00",
    size: "half",
    content: (
      <div className="mt-3 space-y-3">
        <p className="text-sm text-white/70 leading-relaxed">
          Закрытая вечеринка со спикерами после первого дня форума. Барбекю-формат, 500 гостей, New Media.
        </p>
        <ul className="text-sm text-white/55 space-y-1">
          <li>· Барбекю формат</li>
          <li>· Спикеры и партнёры форума</li>
          <li>· Вход по пригласительным</li>
        </ul>
        <a
          href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide mt-1"
        >
          Докупить билет <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    ),
  },
  {
    id: "map",
    type: "expand",
    label: "МЕСТО ПРОВЕДЕНИЯ",
    title: "КАРТА ФОРУМА",
    sub: "Soluxe Hotel Moscow",
    size: "half",
    content: (
      <div className="mt-3 space-y-3">
        <p className="text-sm text-white/70 leading-relaxed">
          ул. Вильгельма Пика, 16. Форум занимает несколько этажей отеля.
        </p>
        <a
          href="https://yandex.ru/maps/-/CPgYyAkr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-white/25 text-white/70 font-semibold text-sm px-5 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors"
        >
          Открыть в картах <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    ),
  },
  {
    id: "networking",
    type: "expand",
    label: "НА ФОРУМЕ",
    title: "НЕТВОРКИНГ",
    sub: "Зона знакомств",
    size: "half",
    content: (
      <div className="mt-3 space-y-2">
        <p className="text-sm text-white/70 leading-relaxed">
          Специальная зона для знакомств с продакшнами, брендами, блогерами и инвесторами между сессиями.
        </p>
      </div>
    ),
  },
  {
    id: "food",
    type: "expand",
    label: "НА ФОРУМЕ",
    title: "ГДЕ ПОЕСТЬ",
    sub: "Кейтеринг и обеды",
    size: "half",
    content: (
      <div className="mt-3">
        <p className="text-sm text-white/70 leading-relaxed">
          Кофе, перекусы и обеды на 1-м этаже. PRO и VIP — отдельная зона с расширенным меню.
        </p>
      </div>
    ),
  },
  {
    id: "online",
    type: "link",
    href: "https://platform.vidmk.ru",
    label: "ТРАНСЛЯЦИЯ И ЗАПИСИ",
    title: "ОНЛАЙН-ЭФИР",
    sub: "platform.vidmk.ru",
    size: "full",
  },
  {
    id: "roast",
    type: "expand",
    label: "ОПЦИИ",
    title: "ПРОЖАРКА ВИДЕО",
    sub: "Разбор от экспертов",
    size: "half",
    content: (
      <div className="mt-3">
        <p className="text-sm text-white/70 leading-relaxed">
          Топовые эксперты разбирают ваши ролики в прямом эфире. Жёстко, честно, полезно.
        </p>
      </div>
    ),
  },
  {
    id: "prizes",
    type: "expand",
    label: "ОПЦИИ",
    title: "РОЗЫГРЫШ ПРИЗОВ",
    sub: "Каждый день форума",
    size: "half",
    content: (
      <div className="mt-3">
        <p className="text-sm text-white/70 leading-relaxed">
          Призы от партнёров VidMK26 в финале каждого дня. Обязательное условие — присутствие в зале.
        </p>
      </div>
    ),
  },
  {
    id: "challenge",
    type: "expand",
    label: "СПЕЦПРОЕКТ",
    title: 'ЧЕЛЛЕНДЖ',
    sub: '"Плати по миру"',
    size: "full",
    content: (
      <div className="mt-3 space-y-3">
        <p className="text-sm text-white/70 leading-relaxed">
          Снимите видео о необычном способе оплаты за рубежом. Лучшие работы выйдут в эфир на VidMK26, авторы получат призы.
        </p>
        <a
          href="https://vidmk.ru"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide"
        >
          Участвовать <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    ),
  },
  {
    id: "pitching",
    type: "link",
    href: "/pitching",
    label: "ЗОНА ПИТЧИНГА",
    title: "ПИТЧИНГ VIDMK26",
    sub: "Инвесторы и проекты",
    badge: "NEW",
    size: "full",
  },
  {
    id: "channel",
    type: "link",
    href: "https://t.me/vidmkru",
    label: "TELEGRAM",
    title: "КАНАЛ VIDMK",
    sub: "@vidmkru",
    size: "half",
  },
  {
    id: "denis",
    type: "link",
    href: "https://t.me/lv_denis_book",
    label: "TELEGRAM",
    title: "ДЕНИС МИЩЕНКО",
    sub: "@lv_denis_book",
    size: "half",
  },
  {
    id: "projects",
    type: "link",
    href: "https://2026.vidmk.ru#ecosystem",
    label: "ЭКОСИСТЕМА",
    title: "ПРОЕКТЫ VIDMK",
    sub: "Все сервисы и проекты",
    size: "full",
  },
  {
    id: "vidmk27",
    type: "expand",
    label: "СЛЕДУЮЩИЙ ФОРУМ",
    title: "VIDMK27",
    sub: "Уже в разработке",
    size: "full",
    content: (
      <div className="mt-3 space-y-3">
        <p className="text-sm text-white/70 leading-relaxed">
          Хотите участвовать со стендом, выступить или стать партнёром? Оставьте заявку сейчас и получите приоритетный доступ.
        </p>
        <a
          href="https://vidmk.ru"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide"
        >
          Оставить заявку <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    ),
  },
  {
    id: "support",
    type: "link",
    href: "https://t.me/VidMK_support",
    label: "ПОДДЕРЖКА",
    title: "НАПИСАТЬ В ПОДДЕРЖКУ",
    sub: "@VidMK_support",
    size: "full",
  },
];

function Tile({ tile, isOpen, onToggle, pairOpenId, pairOnToggle, pair }) {
  const isLink = tile.type === "link";
  const isExpand = tile.type === "expand";

  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[10px] font-bold tracking-[.18em] uppercase ${tile.accent ? "text-black/60" : "text-white/40"}`}>
            {tile.label}
          </span>
          {tile.badge && (
            <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide ${tile.accent ? "bg-black text-primary" : "bg-primary text-black"}`}>
              {tile.badge}
            </span>
          )}
        </div>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${tile.accent ? "bg-black/20" : "bg-white/10"}`}>
          {isLink
            ? <ArrowRight className={`w-3.5 h-3.5 ${tile.accent ? "text-black" : "text-white"}`} />
            : isOpen
              ? <ChevronUp className={`w-3.5 h-3.5 ${tile.accent ? "text-black" : "text-white"}`} />
              : <ChevronDown className={`w-3.5 h-3.5 ${tile.accent ? "text-black" : "text-white"}`} />
          }
        </div>
      </div>
      <div className="mt-3">
        <div className={`font-display font-black uppercase tracking-tight leading-[1.1] ${tile.accent ? "text-black" : "text-white"} ${tile.size === "full" ? "text-[22px]" : "text-[18px]"}`}>
          {tile.title}
        </div>
        <div className={`text-[12px] mt-1 ${tile.accent ? "text-black/60" : "text-white/45"}`}>{tile.sub}</div>
      </div>
      {isOpen && tile.content && (
        <div>{tile.content}</div>
      )}
    </>
  );

  const baseClass = `rounded-2xl p-4 flex flex-col gap-0 transition-all cursor-pointer select-none ${
    tile.accent
      ? "bg-primary"
      : "bg-[#161616] border border-white/8 hover:border-white/15"
  }`;

  if (isLink) {
    return (
      <a
        href={tile.href}
        target={tile.href.startsWith("http") || tile.href.startsWith("tg") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className={baseClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <div className={baseClass} onClick={onToggle}>
      {inner}
    </div>
  );
}

// Group tiles into rows: full-width alone, halves in pairs
function buildRows(tiles) {
  const rows = [];
  let i = 0;
  while (i < tiles.length) {
    if (tiles[i].size === "full") {
      rows.push({ type: "full", tile: tiles[i] });
      i++;
    } else {
      // pair up two halves
      const pair = [tiles[i]];
      if (i + 1 < tiles.length && tiles[i + 1].size === "half") {
        pair.push(tiles[i + 1]);
        i += 2;
      } else {
        i++;
      }
      rows.push({ type: "halves", tiles: pair });
    }
  }
  return rows;
}

export default function X() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const rows = buildRows(TILES);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center">
      <div className="w-full max-w-[480px] px-4 pb-16">

        {/* Header */}
        <div className="pt-10 pb-6 text-center">
          <div className="font-display text-[32px] font-black tracking-tight text-white leading-none">
            VidMK<span className="text-primary">26</span>
          </div>
          <div className="text-white/35 text-sm mt-1.5 tracking-wide">29–30 МАЯ · МОСКВА</div>
        </div>

        {/* Tiles grid */}
        <div className="flex flex-col gap-2">
          {rows.map((row, ri) => {
            if (row.type === "full") {
              const tile = row.tile;
              return (
                <Tile
                  key={tile.id}
                  tile={tile}
                  isOpen={openId === tile.id}
                  onToggle={() => toggle(tile.id)}
                />
              );
            }
            // halves — only one can be open at a time within the pair
            const [t1, t2] = row.tiles;
            return (
              <div key={`row-${ri}`} className="grid grid-cols-2 gap-2">
                <Tile
                  key={t1.id}
                  tile={t1}
                  isOpen={openId === t1.id}
                  onToggle={() => {
                    // close t2 if open, toggle t1
                    setOpenId((prev) => (prev === t1.id ? null : t1.id));
                  }}
                />
                {t2 && (
                  <Tile
                    key={t2.id}
                    tile={t2}
                    isOpen={openId === t2.id}
                    onToggle={() => {
                      setOpenId((prev) => (prev === t2.id ? null : t2.id));
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-10 text-white/15 text-xs tracking-wider uppercase">
          VidMK26 · 29–30 мая 2026 · Москва
        </div>
      </div>
    </div>
  );
}