import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import TicketFormModal from "./TicketFormModal";
import { X } from "lucide-react";
import { motion } from "framer-motion";

function RotationPopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="relative bg-black border border-white/10 rounded-3xl w-full max-w-[540px] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Gold blur */}
        <div className="absolute w-64 h-64 rounded-full bg-primary/20 blur-[80px] -bottom-10 left-10 pointer-events-none" />
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10">
          <X className="w-4 h-4 text-white" />
        </button>
        <div className="relative z-10 p-8 md:p-12">
          <h2 className="font-display text-[clamp(28px,4vw,42px)] font-black uppercase leading-[1] tracking-tight mb-6">
            Ротация <span className="text-primary">QR-визиток</span><br />на экранах
          </h2>
          <p className="text-[15px] text-white/80 leading-relaxed mb-6">
            На экранах по всему форуму транслируются визитки участников. На каждой — фото, краткое био, специализация, ключевые навыки и QR-код для сохранения контактов.
          </p>
          <p className="text-[13px] text-white/45 leading-relaxed mb-8">
            Это удобный инструмент для того, чтобы заявить о себе, привлечь внимание потенциальных заказчиков, найти партнёров, подрядчиков или новых членов команды — без лишних барьеров в коммуникации.
          </p>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-3xl font-black text-primary">2 000 ₽</div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">оформление после оплаты</div>
            </div>
            <a
              href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-black font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors whitespace-nowrap"
            >
              Докупить
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const STANDART_BASE_PRICE = 8900;
const STANDART_STEP = 5; // каждые N продаж
const STANDART_INCREMENT = 100; // +100 ₽ за шаг
const STANDART_TICKET_NAME = "VidMK26 Москва Standart";
const EVENT_ID = 135311;

function calcStandartPrice(soldCount) {
  return STANDART_BASE_PRICE + Math.floor(soldCount / STANDART_STEP) * STANDART_INCREMENT;
}

function fmtRub(n) {
  return new Intl.NumberFormat("ru-RU").format(n) + " ₽";
}

export default function Tickets() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [deadline, setDeadline] = useState("2026-05-15T23:59:59");
  const [showAdmin, setShowAdmin] = useState(false);
  const [modalTicket, setModalTicket] = useState(null);
  const [showRotationPopup, setShowRotationPopup] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  // Standart dynamic pricing
  const [standartSold, setStandartSold] = useState(null); // null = loading
  const [standartPrice, setStandartPrice] = useState(null); // null = loading

  useEffect(() => {
    base44.auth.me().then((user) => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});

    const stored = localStorage.getItem("vidmk_price_deadline");
    if (stored) setDeadline(stored);

    // Scroll to online ticket if hash is #online
    if (window.location.hash === "#online") {
      setTimeout(() => {
        const el = document.getElementById("online");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 500);
    }

    // Load standart price settings via backend function (bypasses RLS)
    const loadPriceSettings = () => {
      base44.functions.invoke("standartPriceSave", { action: "load" })
        .then((res) => {
          const record = res.data?.record;
          if (record) {
            setStandartSold(record.sold_count);
            setStandartPrice(record.current_price);
          }
        })
        .catch(() => {
          // On error, keep existing values (don't reset to 0)
        });
    };

    loadPriceSettings();

    // Sync every 10 minutes
    const syncInterval = setInterval(loadPriceSettings, 10 * 60 * 1000);

    return () => {
      clearInterval(syncInterval);
    };
  }, []);

  const handleSaveDeadline = () => {
    localStorage.setItem("vidmk_price_deadline", deadline);
    window.location.reload();
  };
  return (
    <section id="price" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px] flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Билеты
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
              Выберите <span className="text-primary">свой формат</span>
            </h2>
            <div className="inline-block bg-primary/10 border border-dashed border-primary rounded-[10px] px-3.5 py-2.5 text-xs text-primary font-semibold tracking-wider mt-2">
              ⚡ Текущие цены действуют до 27 мая 2026.
            </div>
          </div>
          {isAdmin &&
          <div className="bg-primary/10 border border-primary/30 rounded-xl p-4 text-sm">
              <button onClick={() => setShowAdmin(!showAdmin)} className="font-bold text-primary hover:text-white transition-colors">
                ⚙️ Админка билетов
              </button>
              {showAdmin &&
            <div className="mt-3 flex flex-col gap-3">
                  <div>
                    <label className="text-xs text-white/55 block mb-1">Дедлайн подорожания:</label>
                    <input
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="bg-black/50 border border-primary/30 rounded px-2 py-1 text-xs text-white w-full" />
                
                  </div>
                  <button
                onClick={handleSaveDeadline}
                className="bg-primary text-black font-bold text-xs px-3 py-1 rounded hover:bg-white transition-colors">
                
                    Сохранить
                  </button>
                </div>
            }
            </div>
          }
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mt-14">

          {/* ONLINE */}
          <div id="online" className="rounded-3xl p-7 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/15 hover:-translate-y-1 transition-all relative">
            <div className="absolute -top-3 right-6 bg-white/10 border border-white/20 text-white/70 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">Online</div>
            <div className="font-display text-3xl font-black uppercase tracking-tight text-white/80">Online</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Онлайн-трансляция 2 дней", "Записи VidMK26, 3 месяца доступа", "Презентации спикеров", "Нетворкинг-чат форума", "Далее подписка 900 ₽/мес"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
              )}
            </ul>
            <div className="mt-2 space-y-3">
              <div>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">7 900 ₽</span>
                  <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">8 900 ₽</span>
                </div>
                <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 27 мая 2026</p>
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="font-display text-[26px] md:text-[30px] font-black tracking-tight text-primary">0 ₽</div>
                    <div className="relative group">
                      <button className="w-5 h-5 rounded-full border border-white/30 flex items-center justify-center text-white/50 hover:text-white/70 hover:border-white/50 transition-colors flex-shrink-0">
                        <span className="text-[10px] font-bold">i</span>
                      </button>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-black/90 border border-white/40 rounded-lg p-2.5 w-52 text-[11px] text-white/90 leading-relaxed z-10 whitespace-normal">
                        Зал 8 Бренды: доступен бесплатно. Здесь выступают продакшны с темами о видео, как инструменте продвижения. Он интересен и клиентам, и специалистам.
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">зал 8 Бренды</p>
                </div>
              </div>
            </div>
            <a href="https://platform.vidmk.ru/" target="_blank" rel="noopener noreferrer" className="w-full block text-center border-2 border-primary text-primary font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-primary hover:text-black transition-colors mt-auto">Перейти и выбрать</a>
          </div>

          {/* ONE DAY */}
          <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/15 hover:-translate-y-1 transition-all relative">
            <div className="absolute -top-3 right-6 bg-white/10 border border-white/20 text-white/70 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">1 день</div>
            <div className="font-display text-3xl font-black uppercase tracking-tight text-white/80">One Day</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">
                <strong>Офлайн 29 или 30 мая</strong>
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-red-400/60 before:font-bold text-red-400/60">
                Записи не включены
                <span className="block text-[11px] text-white/35 mt-0.5">
                  * доступны отдельно<br />за 2 900 ₽/мес —{" "}
                  <a href="https://platform.vidmk.ru" target="_blank" rel="noopener noreferrer" className="text-primary/70 underline underline-offset-2 hover:text-primary">platform.vidmk.ru</a>
                </span>
              </li>
              {["Без онлайн-трансляции", "Без доступа на Питчинг и Зал Инвестиций", "Без презентаций спикеров"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-red-400/60 before:font-bold text-red-400/60">{f}</li>
              )}
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">Нетворкинг-чат форума</li>
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">4 900 ₽</span>
                <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">5 900 ₽</span>
              </div>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 27 мая 2026</p>
            </div>
            <a href="#" onClick={(e) => { e.preventDefault(); if (window.showEventsNhForm) { window.showEventsNhForm('https://events.nethouse.ru/buy_tickets/135311'); } else { window.open('https://events.nethouse.ru/buy_tickets/135311', '_blank'); } }} data-preloaded-form className="w-full block text-center border-2 border-primary text-primary font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-primary hover:text-black transition-colors mt-auto">Купить билет</a>
          </div>

          {/* STANDART */}
           {(() => {
            const sold = standartSold === null ? 0 : standartSold;
            const currentPrice = standartPrice === null ? STANDART_BASE_PRICE : standartPrice;
            const nextPrice = currentPrice + STANDART_INCREMENT;
            const soldInCurrentStep = sold % STANDART_STEP;
            const toNextIncrease = soldInCurrentStep === 0 ? STANDART_STEP : (STANDART_STEP - soldInCurrentStep);
            const progressPercent = soldInCurrentStep === 0 ? 0 : (soldInCurrentStep / STANDART_STEP) * 100;
            const isLoading = standartSold === null || standartPrice === null;
            
            return (
              <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/20 hover:-translate-y-1 transition-all relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40"
                  style={{
                    backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9635209a_image.png')"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                <div className="font-display text-3xl font-black uppercase tracking-tight relative z-10">Standart</div>
                <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5] relative z-10">
                  {["Офлайн-участие 2 дня", "Онлайн-трансляция", "Записи VidMK26, 1 месяц доступа", "Презентации спикеров", "Нетворкинг-чат форума"].map((f) =>
                    <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
                  )}
                </ul>
                <div className="mt-2 relative z-10">
                  {isLoading ? (
                    <div className="space-y-2">
                      <div className="h-8 w-40 bg-white/10 rounded-lg animate-pulse" />
                      <div className="h-1 w-full bg-white/10 rounded-full animate-pulse" />
                    </div>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">{fmtRub(currentPrice)}</span>
                      </div>
                      {/* Прогресс до следующего повышения */}
                      <div className="mt-2">
                       <div className="flex items-center justify-between mb-1">
                         <span className="text-[10px] text-white/40 uppercase tracking-wider">До повышения до {fmtRub(nextPrice)}</span>
                         <span className="text-[10px] text-primary font-bold">{toNextIncrease} шт.</span>
                       </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-primary/60 mt-1.5">⚡ Цена в формате аукциона. Каждые 5 купленных билетов цена растёт на 100 ₽</p>
                      </div>
                    </>
                  )}
                </div>
                <a href="#discounts" onClick={(e) => { e.preventDefault(); document.getElementById("discounts")?.scrollIntoView({ behavior: "smooth" }); }} className="text-[12px] text-primary/70 hover:text-primary transition-colors underline underline-offset-2 text-center relative z-10 block mt-4">Хочу цену ниже</a>
                <a href="#" onClick={(e) => { e.preventDefault(); if (window.showEventsNhForm) { window.showEventsNhForm('https://events.nethouse.ru/buy_tickets/135311'); } else { window.open('https://events.nethouse.ru/buy_tickets/135311', '_blank'); } }} data-preloaded-form className="w-full block text-center bg-primary text-black font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-white transition-colors mt-auto relative z-10">Купить билет</a>
              </div>
            );
          })()}

          {/* PRO */}
          <div className="rounded-3xl p-7 flex flex-col gap-4 bg-primary text-black hover:-translate-y-1 transition-all">
            <div className="font-display text-3xl font-black uppercase tracking-tight">PRO</div>
            <ul className="flex flex-col gap-2 text-[13px] text-black">
              {["Офлайн-участие 2 дня", "Онлайн-трансляция", "Записи VidMK26 и VidMK25, 3 месяца доступа", "Приоритетный доступ в зал инвестиций", "Зал менторов с консультациями от спикеров", "Ротация вашей визитки на экранах"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:font-bold">{f}</li>
              )}
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">18 900 ₽</span>
                <span className="text-sm font-bold opacity-40 line-through whitespace-nowrap">20 900 ₽</span>
              </div>
              <p className="text-[11px] opacity-50 uppercase tracking-wider mt-1">до 27 мая 2026</p>
            </div>
            <a href="#" onClick={(e) => { e.preventDefault(); if (window.showEventsNhForm) { window.showEventsNhForm('https://events.nethouse.ru/buy_tickets/135311'); } else { window.open('https://events.nethouse.ru/buy_tickets/135311', '_blank'); } }} data-preloaded-form className="w-full block text-center bg-black text-primary font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-[#1a1a1a] transition-colors mt-auto">Купить билет</a>
          </div>

          {/* VIP */}
          <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#1a0a2e] border-2 border-[#7c3aed] hover:-translate-y-1 transition-all relative">
            <div className="absolute -top-3 right-6 bg-[#7c3aed] text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">VIP</div>
            <div className="font-display text-3xl font-black uppercase tracking-tight text-[#c4b5fd]">VIP</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Приоритетный доступ ко ВСЕМ залам 2 дня", "Записи всех лекций, 6 месяцев доступа", "Доступ в спикерскую", "Клуб продакшнов — 3 месяца", "Горячие обеды оба дня", "Такси бизнес-класса 2 дня", "Личный менеджер 24/7"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-[#c4b5fd] before:font-bold">{f}</li>
              )}
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-[#c4b5fd] before:font-bold">
                AfterParty{" "}
                <a href="#afterparty" onClick={(e) => { e.preventDefault(); document.getElementById("afterparty")?.scrollIntoView({ behavior: "smooth" }); }} className="text-[#c4b5fd] underline underline-offset-2 hover:opacity-70 transition-opacity text-xs">Подробнее</a>
              </li>
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight text-[#c4b5fd] whitespace-nowrap leading-none">64 900 ₽</span>
                <span className="text-sm font-bold text-white/35 line-through whitespace-nowrap">69 900 ₽</span>
              </div>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mt-1">до 27 мая 2026</p>
            </div>
            <a href="#" onClick={(e) => { e.preventDefault(); if (window.showEventsNhForm) { window.showEventsNhForm('https://events.nethouse.ru/buy_tickets/135311'); } else { window.open('https://events.nethouse.ru/buy_tickets/135311', '_blank'); } }} data-preloaded-form className="w-full block text-center bg-[#7c3aed] text-white font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-[#6d28d9] transition-colors mt-auto">Купить билет</a>
          </div>
        </div>

        {/* ДОПОЛНИТЕЛЬНЫЕ ОПЦИИ */}
        <div className="mt-14">
          <div className="mb-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="flex-1">
                  <h3 className="font-display text-xl uppercase font-black tracking-tight mb-1 text-white/80">Дополнительные опции</h3>
                  <p className="text-sm text-white/40">Можно докупить к любому билету сразу или отдельно позже.</p>
                </div>
              </div>
              <div>
                <button
                  onClick={() => setShowOptions(!showOptions)}
                  className={`text-black font-bold text-sm px-6 py-2.5 rounded-full uppercase tracking-wider transition-all w-full sm:w-auto border-draw-button ${showOptions ? "bg-white hover:bg-white/90" : "bg-primary hover:bg-white neon-flicker"}`}
                >
                  {showOptions ? "Скрыть опции" : "Показать опции"}
                </button>
              </div>
            </div>
          </div>
          {showOptions && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

            {/* AfterParty */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="rounded-2xl p-5 bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-3">
              <div>
                <div className="font-display text-base font-bold uppercase tracking-tight">AfterParty</div>
                <p className="text-xs text-white/45 leading-relaxed mt-1">Закрытая вечеринка со спикерами в 1 день — 29 мая{" "}
                  <a href="#afterparty" onClick={(e) => { e.preventDefault(); document.getElementById("afterparty")?.scrollIntoView({ behavior: "smooth" }); }} className="text-primary underline underline-offset-2 hover:opacity-70 transition-opacity">Подробнее</a>
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="font-display text-xl font-black text-primary">4 500 ₽</span>
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap"
                >
                  Докупить
                </a>
              </div>
            </motion.div>

            {/* Ротация визитки */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
              className="rounded-2xl p-5 bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-3">
              <div>
                <div className="font-display text-base font-bold uppercase tracking-tight">Ротация QR-визитки</div>
                <p className="text-xs text-white/45 leading-relaxed mt-1">
                  Ваша визитка на экранах форума. Оформление после оплаты.{" "}
                  <button onClick={() => setShowRotationPopup(true)} className="text-primary underline underline-offset-2 hover:opacity-70 transition-opacity">Подробнее</button>
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="font-display text-xl font-black text-primary">2 000 ₽</span>
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap"
                >
                  Докупить
                </a>
              </div>
            </motion.div>

            {/* Ротация шоурила */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="rounded-2xl p-5 bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-3">
              <div>
                <div className="font-display text-base font-bold uppercase tracking-tight">Ротация шоурила</div>
                <p className="text-xs text-white/45 leading-relaxed mt-1">На 3 экранах в холле показ вашего рекламного видео или шоурила</p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="font-display text-xl font-black text-primary">20 000 ₽</span>
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap"
                >
                  Докупить
                </a>
              </div>
            </motion.div>

            {/* Записи +1 год */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: "easeOut" }}
              className="rounded-2xl p-5 bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-3">
              <div>
                <div className="font-display text-base font-bold uppercase tracking-tight">Записи +1 год</div>
                <p className="text-xs text-white/45 leading-relaxed mt-1">Продление доступа к записям всех лекций до 1 года</p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="font-display text-xl font-black text-primary">4 900 ₽</span>
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap"
                >
                  Докупить
                </a>
              </div>
            </motion.div>

            {/* Обед в отеле */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
              className="rounded-2xl p-5 bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-3">
              <div>
                <div className="font-display text-base font-bold uppercase tracking-tight">Обед в отеле</div>
                <p className="text-xs text-white/45 leading-relaxed mt-1">Горячий обед в отеле в каждый день форума</p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="font-display text-xl font-black text-primary">2 500 ₽</span>
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap"
                >
                  Докупить
                </a>
              </div>
            </motion.div>

          </div>
          )}
        </div>

      </div>
      {modalTicket && <TicketFormModal ticketType={modalTicket} onClose={() => setModalTicket(null)} />}
      {showRotationPopup && <RotationPopup onClose={() => setShowRotationPopup(false)} />}
    </section>);

}