import React, { useState } from "react";
import { Mail, Send } from "lucide-react";
import TicketFormModal from "./TicketFormModal";

export default function CorporateBlock() {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="py-20 md:py-28 bg-[#4a4620]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="rounded-3xl bg-gradient-to-r from-[#5a5230] to-[#3d3a1f] border border-white/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px]">

            {/* Content */}
            <div className="p-8 md:p-12 order-last lg:order-first">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-start">
                <div>
                  <h2 className="font-display text-[clamp(24px,3vw,48px)] font-black uppercase tracking-tight text-white mb-4">
                    КОРПОРАТИВНЫМ КЛИЕНТАМ
                  </h2>
                  <p className="text-sm text-white/70 mb-6 lg:hidden">При покупке от 4 билетов действует скидка 15%.</p>
                  <p className="text-base text-white/70 mb-6 leading-relaxed">
                    Участие в форуме — это возможность:
                  </p>
                  <ul className="space-y-3 text-sm text-white/60">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span className="uppercase font-bold">Прокачать in-house команду по видео и контенту</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span className="uppercase font-bold">Найти подрядчиков для производства и продвижения</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span className="uppercase font-bold">Узнать, как внедрить AI в видео и маркетинг</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span className="uppercase font-bold">Получить актуальные знания и инсайты</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold mt-1">•</span>
                      <span className="uppercase font-bold">Вдохновить сотрудников на рост</span>
                    </li>
                  </ul>
                </div>

                <div className="w-full lg:w-auto">
                  <p className="text-sm text-white/70 mb-4 hidden lg:block">При покупке от 4 билетов действует скидка 15%.</p>
                  <button
                    onClick={() => setShowModal(true)}
                    className="block bg-primary text-black px-6 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase hover:bg-white transition-colors text-center whitespace-nowrap"
                  >
                    Купить билеты на VIDMK27
                  </button>
                  <div className="mt-8 pt-8 border-t border-white/20">
                    <p className="text-xs text-white/50 mb-3">
                      Для оплаты от юрлица используйте обычную процедуру покупки или напишите нам
                    </p>
                    <a
                      href="mailto:info@vidmk.ru"
                      className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:opacity-70 transition-opacity"
                    >
                      <Mail className="w-4 h-4" />
                      info@vidmk.ru
                    </a>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-xs text-white/50 mb-2">Поддержка</p>
                      <a
                        href="https://t.me/VidMK_support"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:opacity-70 transition-opacity"
                      >
                        <Send className="w-4 h-4" />
                        Диана — @VidMK_support
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo */}
            <div className="relative h-56 lg:h-auto lg:min-h-[420px] order-first lg:order-last">
              <img
                src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/4bde5a60a_VidMK25_1_VZG_3821.jpg"
                alt="Корпоративные клиенты"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#3d3a1f]/40" />
            </div>

          </div>
        </div>
      </div>
      {showModal && <TicketFormModal ticketType="Корпоративный" onClose={() => setShowModal(false)} />}
    </section>
  );
}