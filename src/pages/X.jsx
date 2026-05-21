import React, { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Send, Map, Calendar, Users, Utensils, PartyPopper, Video, Gift, Trophy, Tv, Zap, Phone, Star } from "lucide-react";

const LOGO = "VidMK\u00A026";

function ExpandableItem({ icon: Icon, label, color = "text-white", children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white/5 hover:bg-white/10 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <Icon className={`w-5 h-5 ${color}`} />
          <span className="font-bold text-base text-white">{label}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
      </button>
      {open && (
        <div className="px-5 pb-5 pt-3 bg-white/[0.03] border-t border-white/10">
          {children}
        </div>
      )}
    </div>
  );
}

function LinkItem({ icon: Icon, label, href, color = "text-primary", badge }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") || href.startsWith("https") || href.startsWith("tg") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-left"
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="font-bold text-base text-white">{label}</span>
        {badge && <span className="text-[10px] bg-primary text-black font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">{badge}</span>}
      </div>
      <ExternalLink className="w-4 h-4 text-white/30" />
    </a>
  );
}

function SectionLabel({ label }) {
  return (
    <div className="px-1 pt-2 pb-1">
      <span className="text-[10px] tracking-[.18em] uppercase text-white/30 font-semibold">{label}</span>
    </div>
  );
}

export default function X() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center">
      <div className="w-full max-w-[420px] px-4 pb-12">
        {/* Header */}
        <div className="text-center pt-10 pb-8">
          <div className="font-display text-3xl font-black tracking-tight text-white mb-1">
            VidMK<span className="text-primary">26</span>
          </div>
          <p className="text-sm text-white/40">Всё необходимое на форуме</p>
        </div>

        {/* Items */}
        <div className="flex flex-col gap-3">

          {/* Расписание - прямая ссылка */}
          <LinkItem
            icon={Calendar}
            label="Расписание форума"
            href="https://rasp.vidmk.ru"
            color="text-primary"
            badge="NEW"
          />

          {/* Чат форума - прямая ссылка */}
          <LinkItem
            icon={Send}
            label="Чат форума"
            href="https://t.me/+WR2xOkyY4EbLQ7G6"
            color="text-blue-400"
          />

          <SectionLabel label="На форуме" />

          {/* Нетворкинг - раскрытие */}
          <ExpandableItem icon={Users} label="Нетворкинг" color="text-green-400">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Нетворкинг — главная ценность VidMK26. В специальной зоне нетворкинга вы можете познакомиться с продакшенами, брендами, блогерами и инвесторами. Используйте время между сессиями — именно здесь рождаются коллаборации и сделки.
            </p>
            <p className="text-xs text-white/40 mb-3">Хотите назначить встречу или найти партнёра? Оставьте заявку:</p>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide">
              Оставить заявку <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          {/* Карта - раскрытие с картинкой */}
          <ExpandableItem icon={Map} label="Карта форума" color="text-yellow-400">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Soluxe Hotel Moscow, ул. Вильгельма Пика, 16. Форум занимает несколько этажей. Ниже — схема залов.
            </p>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5 flex items-center justify-center h-48">
              <p className="text-white/30 text-sm">Карта залов — скоро</p>
            </div>
            <a href="https://yandex.ru/maps/-/CPgYyAkr" target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 border border-white/20 text-white/70 font-semibold text-sm px-5 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors">
              Открыть в картах <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          {/* Вечеринка - раскрытие */}
          <ExpandableItem icon={PartyPopper} label="Вечеринка RESET" color="text-pink-400">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              После первого дня форума пройдёт закрытая вечеринка RESET для участников. Живая музыка, нетворкинг в неформальной обстановке и эксклюзивные сюрпризы. Место и время сообщим участникам дополнительно.
            </p>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide">
              Узнать детали <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          {/* Где еда */}
          <ExpandableItem icon={Utensils} label="Где еда" color="text-orange-400">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              На форуме работает кейтеринг: кофе, перекусы и обеды. Зона питания находится на первом этаже рядом с регистрацией. Для обладателей билета PRO и VIP — отдельная зона с расширенным меню.
            </p>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white/70 font-semibold text-sm px-5 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors">
              Подробнее <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          <SectionLabel label="Опции" />

          {/* Прожарка видео */}
          <ExpandableItem icon={Video} label="Прожарка видео" color="text-red-400">
            <p className="text-sm text-white/60 leading-relaxed mb-3">
              Специальная сессия, на которой топовые эксперты в прямом эфире разбирают ваши ролики и видеопроекты. Жёстко, честно, полезно. Подайте свою работу — попадёте под прицел профессионального взгляда.
            </p>
          </ExpandableItem>

          {/* Розыгрыш призов */}
          <ExpandableItem icon={Gift} label="Розыгрыш призов" color="text-purple-400">
            <p className="text-sm text-white/60 leading-relaxed mb-3">
              В финале каждого дня форума — розыгрыш ценных призов среди участников. Гаджеты, подписки, курсы и сюрпризы от партнёров VidMK26. Обязательное условие участия — присутствие в зале во время розыгрыша.
            </p>
          </ExpandableItem>

          {/* Ваши фото - прямая ссылка */}
          <LinkItem
            icon={Star}
            label="Ваши фото"
            href="https://vidmk.ru"
            color="text-yellow-400"
          />

          <SectionLabel label="Подписаться" />

          {/* VidMK27 */}
          <ExpandableItem icon={Zap} label="VidMK27 — следующий форум" color="text-primary">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              VidMK27 уже в разработке. Ещё больше залов, спикеров и форматов. Хотите участвовать со стендом, выступить или стать партнёром? Оставьте заявку сейчас — и получите приоритетный доступ к условиям следующего года.
            </p>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide">
              Заявка на VidMK27 <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          {/* Online-эфир */}
          <ExpandableItem icon={Tv} label="Online-эфир / записи" color="text-cyan-400">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Все сессии форума транслируются онлайн и записываются. Не успели на лекцию? Получите доступ к записям — все выступления будут доступны участникам после форума в личном кабинете.
            </p>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white/70 font-semibold text-sm px-5 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors">
              Смотреть эфир <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          {/* Челлендж */}
          <ExpandableItem icon={Trophy} label='Челлендж "Плати по миру"' color="text-green-400">
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Специальный челлендж форума: снимите видео о том, как вы платите за рубежом — необычный способ, нестандартная история. Лучшие работы выйдут в эфир прямо на VidMK26, а авторы получат призы от партнёров.
            </p>
            <a href="https://vidmk.ru" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-colors uppercase tracking-wide">
              Участвовать <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ExpandableItem>

          <SectionLabel label="Каналы и ресурсы" />

          <LinkItem
            icon={Send}
            label="Канал VidMK"
            href="https://t.me/vidmkru"
            color="text-blue-400"
          />

          <LinkItem
            icon={Send}
            label="Канал Денис Мищенко"
            href="https://t.me/lv_denis_book"
            color="text-blue-400"
          />

          <LinkItem
            icon={Star}
            label="Проекты VidMK"
            href="https://vidmk.ru/creators#ecosystem"
            color="text-primary"
          />

          <SectionLabel label="Питчинг" />

          <LinkItem
            icon={Zap}
            label="Питчинг VidMK26"
            href="/pitching"
            color="text-primary"
          />

          <SectionLabel label="Поддержка" />

          <LinkItem
            icon={Phone}
            label="Поддержка TG"
            href="https://t.me/VidMK_support"
            color="text-green-400"
          />

          <LinkItem
            icon={Phone}
            label="Поддержка — МАКС"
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