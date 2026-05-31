import React, { useState, useEffect } from "react";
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
              className="bg-primary text-black font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors whitespace-nowrap">
              
              Докупить
            </a>
          </div>
        </div>
      </div>
    </div>);

}



export default function Tickets() {
  const [modalTicket, setModalTicket] = useState(null);
  const [showRotationPopup, setShowRotationPopup] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    // Scroll to online ticket if hash is #online
    if (window.location.hash === "#online") {
      setTimeout(() => {
        const el = document.getElementById("online");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 500);
    }
  }, []);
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
          </div>
        </div>

        {/* Date badge */}
        <div className="mt-6 mb-2 flex flex-wrap gap-3 items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/10">
            <span className="text-primary font-bold text-sm tracking-wider">12–13 июня 2027 · Москва</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/50">
            <span className="text-red-400 font-black text-sm tracking-wider uppercase">⚡ Раннее предложение</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">

          {/* ЛЕКЦИИ (ex-Online) — highlighted */}
          <div id="online" className="rounded-3xl p-7 flex flex-col gap-4 border-2 border-primary hover:-translate-y-1 transition-all relative" style={{ background: "linear-gradient(135deg, #0f0a00 0%, #1a1000 100%)" }}>
            <div className="absolute -top-3 left-6 bg-primary text-black px-3.5 py-1.5 rounded-full text-[11px] font-black tracking-wider uppercase">Записи</div>
            <div className="font-display text-3xl font-black uppercase tracking-tight text-primary">Лекции</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Записи всех залов форума", "Презентации спикеров", "Нетворкинг-чат форума"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
              )}
            </ul>
            <div className="mt-2 space-y-3">
              <div className="border border-primary/40 rounded-xl px-4 py-3 flex flex-col gap-1 w-full">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none text-primary">900 ₽</span>
                  <span className="text-xs text-white/40">/ мес</span>
                </div>
                <span className="text-xs text-primary font-bold uppercase tracking-wider">Все залы</span>
              </div>
            </div>
            <a href="https://platform.vidmk.ru/" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-primary text-black font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-white transition-colors mt-auto">Смотреть записи</a>
          </div>

          {/* STANDART */}
          <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#0a0a0a] border-2 border-white/20 hover:-translate-y-1 transition-all relative overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{ backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a9635209a_image.png')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
            <div className="font-display text-3xl font-black uppercase tracking-tight relative z-10">Standart</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5] relative z-10">
              {["Офлайн-участие 2 дня", "Записи VidMK27, 1 месяц доступа", "Презентации спикеров", "Нетворкинг-чат форума"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">{f}</li>
              )}
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-primary before:font-bold">
                <span className="text-primary font-semibold">🎁 Бонус: +1 встреча в клубе <a href="https://hov.pro" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70">HoV</a></span>
              </li>
            </ul>
            <div className="mt-2 relative z-10 flex items-baseline gap-3 flex-wrap">
              <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">5 900 ₽</span>
              <span className="font-display text-[18px] font-black tracking-tight whitespace-nowrap leading-none text-white/30 line-through">9 700 ₽</span>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/164738" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-primary text-black font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-white transition-colors mt-auto relative z-10">Купить билет</a>
          </div>

          {/* PRO */}
          <div className="rounded-3xl p-7 flex flex-col gap-4 bg-primary text-black hover:-translate-y-1 transition-all">
            <div className="font-display text-3xl font-black uppercase tracking-tight">PRO</div>
            <ul className="flex flex-col gap-2 text-[13px] text-black">
              {["Офлайн-участие 2 дня", "Записи VidMK27 и VidMK26, 3 месяца доступа", "Зал менторов с консультациями от спикеров", "Ротация вашей визитки на экранах"].map((f) =>
                  <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:font-bold">{f}</li>
              )}
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:font-bold">
                <span className="font-semibold">🎁 Бонус: +2 встречи в клубе <a href="https://hov.pro" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70">HoV</a></span>
              </li>
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight whitespace-nowrap leading-none">10 900 ₽</span>
                <span className="font-display text-[18px] font-black tracking-tight whitespace-nowrap leading-none text-black/40 line-through">19 900 ₽</span>
              </div>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/164738" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-black text-primary font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-[#1a1a1a] transition-colors mt-auto">Купить билет</a>
          </div>

          {/* VIP */}
          <div className="rounded-3xl p-7 flex flex-col gap-4 bg-[#1a0a2e] border-2 border-[#7c3aed] hover:-translate-y-1 transition-all relative">
            <div className="absolute -top-3 right-6 bg-[#7c3aed] text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase">VIP</div>
            <div className="font-display text-3xl font-black uppercase tracking-tight text-[#c4b5fd]">VIP</div>
            <ul className="flex flex-col gap-2 text-[13px] text-[#e5e5e5]">
              {["Приоритетный доступ ко ВСЕМ залам 2 дня", "Записи всех лекций, 6 месяцев доступа", "Доступ в спикерскую", "Клуб продакшнов — 3 месяца", "Горячие обеды оба дня", "Такси бизнес-класса 2 дня", "Личный менеджер 24/7", "AfterParty"].map((f) =>
              <li key={f} className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-[#c4b5fd] before:font-bold">{f}</li>
              )}
            </ul>
            <div className="mt-2">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-display text-[26px] md:text-[30px] font-black tracking-tight text-[#c4b5fd] whitespace-nowrap leading-none">49 900 ₽</span>
                <span className="font-display text-[18px] font-black tracking-tight whitespace-nowrap leading-none text-white/30 line-through">69 900 ₽</span>
              </div>
            </div>
            <a href="https://events.nethouse.ru/buy_tickets/164738" target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-[#7c3aed] text-white font-bold text-[14px] py-[16px] rounded-full tracking-wider uppercase hover:bg-[#6d28d9] transition-colors mt-auto">Купить билет</a>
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
                  className={`text-black font-bold text-sm px-6 py-2.5 rounded-full uppercase tracking-wider transition-all w-full sm:w-auto border-draw-button ${showOptions ? "bg-white hover:bg-white/90" : "bg-primary hover:bg-white neon-flicker"}`}>
                  
                  {showOptions ? "Скрыть опции" : "Показать опции"}
                </button>
              </div>
            </div>
          </div>
          {showOptions &&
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
                  <a href="#afterparty" onClick={(e) => {e.preventDefault();document.getElementById("afterparty")?.scrollIntoView({ behavior: "smooth" });}} className="text-primary underline underline-offset-2 hover:opacity-70 transition-opacity">Подробнее</a>
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="font-display text-xl font-black text-primary">4 500 ₽</span>
                <a
                  href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195.318176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap">
                  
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
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap">
                  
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
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap">
                  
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
                  className="text-[12px] font-bold px-4 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-colors uppercase tracking-wider whitespace-nowrap">
                  
                  Докупить
                </a>
              </div>
            </motion.div>

          </div>
          }
        </div>

      </div>
      {modalTicket && <TicketFormModal ticketType={modalTicket} onClose={() => setModalTicket(null)} />}
      {showRotationPopup && <RotationPopup onClose={() => setShowRotationPopup(false)} />}
    </section>);

}