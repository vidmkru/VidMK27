import React, { useState } from "react";
import { Search, Sparkles, Map, Calendar, Users, Utensils, PartyPopper, Video, Gift, Trophy, Tv, Zap, Phone, Star, Send, ExternalLink, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";

const QUICK_FILTERS = ["Всё", "Расписание", "Нетворкинг", "Поддержка"];

const SMART_CARDS = [
  {
    label: "Расписание",
    sub: "29–30 мая",
    bg: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
    href: "https://rasp.vidmk.ru",
    badge: "NEW",
  },
  {
    label: "Чат форума",
    sub: "Telegram",
    bg: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&q=80",
    href: "https://t.me/+WR2xOkyY4EbLQ7G6",
  },
  {
    label: "Afterparty",
    sub: "29 мая · 20:00",
    bg: "https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?w=400&q=80",
    href: "https://2026.vidmk.ru#afterparty",
  },
];

function SmartCard({ label, sub, bg, href, badge }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative rounded-2xl overflow-hidden flex-shrink-0 w-[130px] h-[160px] cursor-pointer"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
      {badge && (
        <div className="absolute top-2 left-2 bg-primary text-black text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide">
          {badge}
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <div className="font-bold text-white text-sm leading-tight">{label}</div>
        <div className="text-white/60 text-[11px] mt-0.5">{sub}</div>
      </div>
    </a>
  );
}

function ExpandableItem({ icon: Icon, label, color = "text-white", badge, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/5 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-white/10`}>
            <Icon className={`w-4 h-4 ${color}`} />
          </div>
          <span className="font-semibold text-[15px] text-white">{label}</span>
          {badge && (
            <span className="text-[9px] bg-primary text-black font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide">
              {badge}
            </span>
          )}
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-white/30 flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-white/30 flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-white/5">
          {children}
        </div>
      )}
    </div>
  );
}

function LinkRow({ icon: Icon, label, href, color = "text-primary", badge, sub }) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") || href?.startsWith("tg") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-3.5 rounded-2xl hover:bg-white/5 transition-colors"
      style={{ background: "rgba(255,255,255,0.05)" }}
    >
      <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/10 flex-shrink-0">
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-[15px] text-white leading-tight">{label}</div>
        {sub && <div className="text-[11px] text-white/40 mt-0.5">{sub}</div>}
      </div>
      {badge && (
        <span className="text-[9px] bg-primary text-black font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide flex-shrink-0">
          {badge}
        </span>
      )}
      <ChevronRight className="w-4 h-4 text-white/25 flex-shrink-0" />
    </a>
  );
}

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between px-1 pt-5 pb-2">
      <span className="font-bold text-base text-white">{title}</span>
      {action && (
        <span className="text-[11px] text-primary font-semibold flex items-center gap-1">
          {action}
        </span>
      )}
    </div>
  );
}

export default function X() {
  const [activeFilter, setActiveFilter] = useState("Всё");
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center">
      <div className="w-full max-w-[420px] px-4 pb-16">

        {/* Header */}
        <div className="pt-10 pb-2">
          <div className="text-white/50 text-sm mb-1">29–30 мая · Москва</div>
          <div className="font-display text-[28px] font-black text-white leading-tight">
            VidMK<span className="text-primary">26</span>
          </div>
          <div className="text-white/40 text-sm mt-0.5">Всё необходимое на форуме</div>
        </div>

        {/* Search bar */}
        <div className="mt-4 relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Найти: расписание, нетворкинг..."
            className="w-full bg-white/8 border border-white/10 rounded-2xl pl-10 pr-12 py-3.5 text-sm text-white placeholder-white/30 outline-none focus:border-primary/50 transition-colors"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-black" />
          </button>
        </div>

        {/* Quick filters */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
          {QUICK_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                activeFilter === f
                  ? "bg-primary text-black"
                  : "bg-white/8 text-white/60 hover:bg-white/12"
              }`}
              style={{ background: activeFilter === f ? undefined : "rgba(255,255,255,0.07)" }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Smart Cards */}
        <SectionHeader title="Быстрый доступ" />
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
          {SMART_CARDS.map((c) => (
            <SmartCard key={c.label} {...c} />
          ))}
        </div>

        {/* На форуме */}
        <SectionHeader title="На форуме" />
        <div className="flex flex-col gap-2">
          <ExpandableItem icon={Map} label="Карта форума" color="text-yellow-400">
            <p className="text-sm text-white/55 leading-relaxed mb-3 mt-2">
              Soluxe Hotel Moscow, ул. Вильгельма Пика, 16. Форум занимает несколько этажей.
            </p>
            <a
              href="https://yandex.ru/maps/-/CPgYyAkr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white/70 font-semibold text-sm px-4 py-2 rounded-full hover:border-primary hover:text-primary transition-colors"
            >
              Открыть в картах <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          <ExpandableItem icon={Users} label="Нетворкинг" color="text-green-400">
            <p className="text-sm text-white/55 leading-relaxed mb-3 mt-2">
              Специальная зона нетворкинга — знакомьтесь с продакшнами, брендами, блогерами и инвесторами между сессиями.
            </p>
            <a
              href="https://2026.vidmk.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-4 py-2 rounded-full hover:bg-white transition-colors uppercase tracking-wide"
            >
              Подробнее <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          <ExpandableItem icon={PartyPopper} label="Afterparty — 29 мая" color="text-pink-400" badge="20:00">
            <p className="text-sm text-white/55 leading-relaxed mb-3 mt-2">
              Закрытая вечеринка после первого дня форума. Барбекю-формат, спикеры, партнёры, 500 гостей. New Media.
            </p>
            <a
              href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-4 py-2 rounded-full hover:bg-white transition-colors uppercase tracking-wide"
            >
              Докупить билет <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          <ExpandableItem icon={Utensils} label="Где поесть" color="text-orange-400">
            <p className="text-sm text-white/55 leading-relaxed mt-2">
              Кейтеринг: кофе, перекусы и обеды. Зона питания на первом этаже. PRO и VIP — отдельная зона с расширенным меню.
            </p>
          </ExpandableItem>
        </div>

        {/* Опции */}
        <SectionHeader title="Опции форума" />
        <div className="flex flex-col gap-2">
          <ExpandableItem icon={Video} label="Прожарка видео" color="text-red-400">
            <p className="text-sm text-white/55 leading-relaxed mt-2">
              Топовые эксперты разбирают ваши ролики в прямом эфире. Жёстко, честно, полезно.
            </p>
          </ExpandableItem>

          <ExpandableItem icon={Gift} label="Розыгрыш призов" color="text-purple-400">
            <p className="text-sm text-white/55 leading-relaxed mt-2">
              В финале каждого дня — розыгрыш призов от партнёров VidMK26. Обязательное условие — присутствие в зале.
            </p>
          </ExpandableItem>

          <ExpandableItem icon={Trophy} label='Челлендж "Плати по миру"' color="text-green-400">
            <p className="text-sm text-white/55 leading-relaxed mb-3 mt-2">
              Снимите видео о необычном способе оплаты за рубежом. Лучшие выйдут в эфир на VidMK26.
            </p>
            <a
              href="https://vidmk.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-4 py-2 rounded-full hover:bg-white transition-colors uppercase tracking-wide"
            >
              Участвовать <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>
        </div>

        {/* Эфир и записи */}
        <SectionHeader title="Онлайн и записи" />
        <div className="flex flex-col gap-2">
          <LinkRow
            icon={Tv}
            label="Смотреть онлайн-эфир"
            sub="platform.vidmk.ru"
            href="https://platform.vidmk.ru"
            color="text-cyan-400"
          />
          <LinkRow
            icon={Star}
            label="Ваши фото с форума"
            sub="Фотоальбом"
            href="https://vidmk.ru"
            color="text-yellow-400"
          />
        </div>

        {/* Питчинг */}
        <SectionHeader title="Питчинг" />
        <div className="flex flex-col gap-2">
          <LinkRow
            icon={Zap}
            label="Питчинг VidMK26"
            sub="Зал питчинга"
            href="/pitching"
            color="text-primary"
            badge="NEW"
          />
        </div>

        {/* Каналы */}
        <SectionHeader title="Каналы и ресурсы" />
        <div className="flex flex-col gap-2">
          <LinkRow
            icon={Send}
            label="Чат форума"
            sub="Нетворкинг участников"
            href="https://t.me/+WR2xOkyY4EbLQ7G6"
            color="text-blue-400"
          />
          <LinkRow
            icon={Send}
            label="Канал VidMK"
            sub="@vidmkru"
            href="https://t.me/vidmkru"
            color="text-blue-400"
          />
          <LinkRow
            icon={Send}
            label="Денис Мищенко"
            sub="@lv_denis_book"
            href="https://t.me/lv_denis_book"
            color="text-blue-400"
          />
          <LinkRow
            icon={Star}
            label="Проекты VidMK"
            sub="Экосистема"
            href="https://2026.vidmk.ru#ecosystem"
            color="text-primary"
          />
        </div>

        {/* VidMK27 */}
        <SectionHeader title="Следующий форум" />
        <div className="flex flex-col gap-2">
          <ExpandableItem icon={Zap} label="VidMK27 — уже в разработке" color="text-primary">
            <p className="text-sm text-white/55 leading-relaxed mb-3 mt-2">
              Хотите участвовать со стендом, выступить или стать партнёром? Оставьте заявку сейчас.
            </p>
            <a
              href="https://vidmk.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-4 py-2 rounded-full hover:bg-white transition-colors uppercase tracking-wide"
            >
              Заявка на VidMK27 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>
        </div>

        {/* Support */}
        <SectionHeader title="Поддержка" />
        <div className="flex flex-col gap-2">
          <LinkRow
            icon={Phone}
            label="Поддержка форума"
            sub="@VidMK_support"
            href="https://t.me/VidMK_support"
            color="text-green-400"
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-10 text-white/20 text-xs">
          VidMK26 · 29–30 мая 2026 · Москва
        </div>
      </div>
    </div>
  );
}