import React, { useState, useEffect, useRef } from "react";
import { Mail, Send, Star, Newspaper } from "lucide-react";
import { base44 } from "@/api/base44Client";

const OPTIONS = [
  {
    id: "standard",
    label: "Стандартная",
    price: "350 000 ₽",
    badge: "Базовый минимум",
    features: [
      "Стенд в зоне Tech Expo (6 м²)",
      "Лого на сайте vidmk.ru",
      "Лого на экранах форума",
      "Участие в 1 эфире онлайн студии",
      "1 рекламная интеграция в рассылке",
      "2 билета PRO в подарок",
    ],
  },
  {
    id: "extended",
    label: "Расширенная",
    price: "550 000 ₽",
    badge: "Максимальный охват",
    features: [
      "Стенд в зоне Tech Expo (12 м²)",
      "3 Лого на сайте vidmk.ru",
      "3 Лого на экранах форума",
      "Участие в 2 эфирах онлайн студии",
      "2 рекламных поста в Telegram + VK",
      "Рекламное видео на экранах в холе",
      "Интеграция в платформу записей лекций",
      "Спикер от вашей компании в программе форума",
      "5 билетов PRO в подарок",
      "Билеты для розыгрыша среди аудитории",
    ],
  },
];

function TiltCard({ partner }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -12;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 12;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };

  const inner = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex items-center justify-center p-5 rounded-xl bg-white cursor-pointer min-h-[72px]"
      style={{ transition: "transform 0.15s ease", willChange: "transform" }}
    >
      {partner.logo_url ? (
        <img src={partner.logo_url} alt={partner.name} className="h-10 sm:h-14 max-w-[85%] sm:max-w-[150px] object-contain" />
      ) : (
        <span className="text-black font-bold text-sm text-center leading-tight">{partner.name}</span>
      )}
    </div>
  );

  return partner.website_url ? (
    <a href={partner.website_url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : inner;
}

export default function PartnerIntegration() {
  const [selected, setSelected] = useState("extended");
  const [infoLogos, setInfoLogos] = useState([]);

  useEffect(() => {
    base44.entities.Logo.filter({ is_active: true }, "order", 100)
      .then((logos) => setInfoLogos(logos.filter((p) => p.partner_type === "info")))
      .catch(() => {});
  }, []);

  return (
    <section id="partner-integration" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">

        {/* === ПАРТНЁРСКАЯ ИНТЕГРАЦИЯ === */}
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Интеграция партнёра
        </span>
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-3">
          Ваш бренд <span className="text-primary">на форуме</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[650px] leading-relaxed">
          Мы создали ключевую площадку в индустрии для вашей интеграции. 3 000+ платежеспособных профессионалов в одном месте. <br />Каждый 5-й участник — основатель студии или продюсер проекта.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {OPTIONS.map((opt) => (
            <div
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`cursor-pointer rounded-2xl p-7 border-2 transition-all relative overflow-hidden ${
                selected === opt.id
                  ? "border-primary bg-primary/5"
                  : "border-white/15 bg-[#0a0a0a] hover:border-white/30"
              }`}
              style={opt.id === "extended" ? { backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e3f07baf2_VidMK25_1_OA6_0126.jpg')", backgroundSize: "cover", backgroundPosition: "center" } : {}}
            >
              {opt.id === "extended" && <div className="absolute inset-0 bg-black/60" />}
              <div className="relative z-10">
                <div className="mb-4">
                  <div className="text-[10px] tracking-[.15em] uppercase text-white/40 font-bold mb-1">{opt.label}</div>
                  <div className="font-display text-3xl font-black text-primary leading-none">{opt.price}</div>
                </div>
                <ul className="space-y-2">
                  {opt.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/65">
                      <Star className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA партнёра */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-20">
          <div>
            <div className="font-display text-base font-bold uppercase tracking-tight mb-1">Анна Титова</div>
            <div className="text-sm text-white/45 mb-3">Партнёрские интеграции</div>
            <div className="flex flex-wrap gap-2">
              <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-4 py-2 rounded-full hover:bg-white transition-colors">
                <Send className="w-3.5 h-3.5" /> Telegram
              </a>
              <span className="inline-flex items-center gap-1.5 border border-white/20 text-white/50 text-xs px-3 py-2 rounded-full">
                <Mail className="w-3.5 h-3.5" /> info@vidmk.ru
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href="https://t.me/annya_yana" target="_blank" rel="noopener noreferrer"
              className="bg-primary text-black font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white transition-colors">
              Оставить заявку
            </a>
            <a href="https://files.vidmk.ru/VidMK26.pdf" target="_blank" rel="noopener noreferrer"
              className="border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-full uppercase tracking-wider hover:bg-white/10 transition-colors">
              Скачать медиа-кит
            </a>
          </div>
        </div>

        {/* === СМИ И ИНФОПАРТНЁРЫ === */}
        <div className="border-t border-white/10 pt-16">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />СМИ и Инфопартнёры
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
            {/* Аккредитация */}
            <div>
              <h3 className="font-display text-[clamp(22px,2.5vw,38px)] leading-[1.05] tracking-tight uppercase font-black mb-4">
                Медиааккредитация <span className="text-primary">на форум</span>
              </h3>
              <p className="text-sm text-white/55 leading-relaxed mb-4">
                VidMK26 — крупнейшее отраслевое событие в сфере кино и видеопроизводства. Мы открыты к сотрудничеству со СМИ, отраслевыми изданиями и медиапроектами, освещающими индустрию.
              </p>
              <p className="text-sm text-white/55 leading-relaxed mb-6">
                Для аккредитации на форум пришлите на указанную почту название СМИ с активной ссылкой, ФИО редактора/корреспондента, данные техники (при необходимости) и контакты для связи.
              </p>
              <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Newspaper className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold uppercase tracking-tight mb-0.5">Анастасия Ботова</div>
                  <div className="text-xs text-white/40 mb-2">PR и аккредитация СМИ</div>
                  <a
                    href="mailto:anabot@internet.ru"
                    className="inline-flex items-center gap-1.5 bg-primary text-black font-bold text-xs px-4 py-2 rounded-full hover:bg-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" /> anabot@internet.ru
                  </a>
                </div>
              </div>
            </div>

            {/* Инфопартнёры */}
            {infoLogos.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-[10px] tracking-[.15em] uppercase font-bold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300">Info</span>
                  <span className="text-xs text-white/30 uppercase tracking-wider">Информационные партнёры</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {infoLogos.map((p) => (
                    <TiltCard key={p.id} partner={p} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}