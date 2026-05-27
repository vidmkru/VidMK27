import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";

function ParkingPopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="relative bg-[#0a0a0a] border border-white/15 rounded-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
          <X className="w-4 h-4 text-white" />
        </button>
        <h3 className="font-display text-base font-black uppercase tracking-tight text-white mb-3">Парковка / Каршеринг</h3>
        <p className="text-sm text-white/75 leading-relaxed mb-2">
          Парковка на территории отеля — <span className="text-primary font-semibold">150 ₽/час</span>, <span className="text-primary font-semibold">1 500 ₽/сутки</span>.
        </p>
        <p className="text-sm text-red-400/80 leading-relaxed">
          Каршеринг не рекомендуем. Ближайшая городская парковка находится в 15 мин от отеля.
        </p>
      </div>
    </div>
  );
}

export default function VenueBlock() {
  const [showParking, setShowParking] = useState(false);
  return (
    <section id="venue" className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://s0.rbk.ru/v6_top_pics/resized/1200xH/media/img/0/32/756645292435320.png')" }}
      />
      <div className="absolute inset-0 bg-black/75" />
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-14 items-center">
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black text-white whitespace-nowrap mb-8">
                Где и <span className="text-primary">когда.</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-8">
              <div className="flex flex-col gap-2">
                <p className="font-display text-xl font-black uppercase tracking-tight text-white leading-tight">
                  Soluxe Hotel<br />Moscow
                </p>
                <a href="https://yandex.ru/maps/-/CPgYyAkr" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-primary transition-colors underline underline-offset-2">
                  ул. Вильгельма Пика, д.16
                </a>
                <p className="text-sm text-white/50">м. Ботанический сад</p>
                <div className="flex gap-3 mt-1 items-center flex-wrap">
                  <a href="https://yandex.ru/maps/-/CPgYyAkr" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:text-white transition-colors underline underline-offset-2">Яндекс карты</a>
                  <a href="https://2gis.ru/moscow/firm/70000001050202311" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:text-white transition-colors underline underline-offset-2">2GIS</a>
                  <div className="relative group">
                    <button className="flex items-center gap-1 text-xs text-white/50 hover:text-white/80 transition-colors">
                      <span>Парковка/Каршеринг</span>
                      <span className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center text-[10px] font-bold flex-shrink-0">i</span>
                    </button>
                    <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-black/95 border border-white/20 rounded-xl p-3 w-60 text-[11px] leading-relaxed z-50 shadow-xl">
                      <p className="text-white/80 mb-1.5">Парковка на территории отеля — <span className="text-primary">150 ₽/час</span>, <span className="text-primary">1 500 ₽/сутки</span>.</p>
                      <p className="text-red-400/80">Каршеринг не рекомендуем. Ближайшая городская парковка в 15 мин от отеля.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-px bg-white/10 hidden sm:block" />

              <div className="flex flex-col gap-2">
                <p className="font-display text-xl font-black uppercase tracking-tight text-white leading-tight">
                  29–30 мая 2026
                </p>
                <p className="text-sm text-white/50">10:00 — 20:00</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#price"
                onClick={(e) => { e.preventDefault(); document.getElementById("price")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 bg-primary text-black font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:bg-white transition-colors"
              >
                Купить билет <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://rasp.vidmk.ru/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 text-white font-bold text-[15px] px-8 py-[18px] rounded-full tracking-wider uppercase hover:border-primary hover:text-primary transition-colors"
              >
                Программа 2026
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}