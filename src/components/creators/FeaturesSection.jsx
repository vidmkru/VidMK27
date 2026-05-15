import React, { useState } from "react";
import { Mic2, Users, Video, Zap, QrCode, Film, Sparkles, Gift, X } from "lucide-react";

const DEFAULT_FEATURES = [
{
  id: "01",
  tag: "Инвестиции",
  title: "Питчинг Сериалов и Шоу",
  desc: "Авторы презентуют идеи инвесторам, продюсерам и онлайн-кинотеатрам. Мы ориентируемся на реальные гранты и финансирование. Проходит при участии ИРИ. Приём заявок завершен.",
  icon: Zap
},
{
  id: "02",
  tag: "Менторы",
  title: "Зал менторов",
  desc: "Личные бизнес-консультации от экспертов по темам управления продакшном. Финансы, процессы, продукт, продвижение. Владельцы успешных компаний дадут конкретные шаги. 30 минут, один-на-один. Доступно с тарифа PRO.",
  icon: Sparkles,
  badge: "PRO / VIP"
},
{
  id: "03",
  tag: "B2B Match Zone",
  title: "Организованный нетворкинг",
  desc: "15-минутные встречи с маркетологами и бизнесом в зоне нетворкинга. Поможет получить новые проекты.",
  icon: Users,
  image: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b32ae4a2f_image.png"
},
{
  id: "04",
  tag: "Tech Expo",
  title: "Выставка оборудования\nи AI-сервисов",
  desc: "Камеры, свет, объективы, AI-сервисы и софт. Можно протестировать, поговорить с инженерами и получить специальные цены. Окупает полностью билет на форум.",
  icon: Zap,
  image: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/23440d970_image.png"
},
{
  id: "05",
  tag: "Разборы",
  title: "Разбор вашего видео",
  desc: "Принесите ролик — топы разберут по кадрам и подскажут, что улучшить. Предметная дискуссия про конкретику без воды.",
  icon: Video,
  image: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/9e02aa195_image.png"
},
{
  id: "06",
  tag: "Afterparty",
  title: "Вечерний нетворкинг",
  desc: "500 ключевых участников форума, спикеры и специальные гости. Закрытая вечеринка для своих. Здесь рождаются новые проекты.",
  icon: Mic2,
  badge: "Отдельная опция",
  highlight: true
},
{
  id: "07",
  tag: "Контакты",
  title: "Ротация QR-визиток",
  desc: "Ваша визитка показывается на 10 экранах форума. Нетворкинг работает без вашего участия. Подходит для особо скромных.",
  icon: QrCode,
  badge: "Отдельная опция"
},
{
  id: "08",
  tag: "Актёрам",
  title: "Съёмка визиток актёров",
  desc: "Съёмка актёрских визиток прямо на форуме. Консультации от талант-менеджеров. 5 лучших визиток попадают на разбор топовым кастинг-директорам. Лифт в индустрию для самых талантливым.",
  icon: Film,
  badge: "Эксклюзив"
},
{
  id: "09",
  tag: "Нетворкинг и подарки",
  title: "Игровые знакомства",
  desc: "Мы сделали простые активности, которые позволят вам шагнуть за рамки скромности и легко познакомиться с десятками ценных людей.\nПриготовили подарков на **500 000** рублей",
  icon: Gift
}];


function QrCardPopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="relative bg-black border border-white/10 rounded-3xl w-full max-w-[560px] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="absolute w-72 h-72 rounded-full bg-primary/15 blur-[100px] -bottom-10 right-0 pointer-events-none" />
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10">
          <X className="w-4 h-4 text-white" />
        </button>
        <div className="relative z-10 p-8 md:p-10">
          <div className="text-[10px] tracking-[.18em] uppercase text-primary font-bold mb-3">Контакты · Нетворкинг</div>
          <h2 className="font-display text-[clamp(24px,3.5vw,36px)] font-black uppercase leading-[1.05] tracking-tight mb-4">
            Ротация <span className="text-primary">QR-визиток</span><br />на экранах
          </h2>
          <p className="text-[15px] text-white/70 leading-relaxed mb-6">
            Ваша визитка показывается на 10 экранах по всему форуму. Нетворкинг работает без вашего участия — даже пока вы слушаете доклад или стоите в очереди за кофе.
          </p>
          <p className="text-[14px] text-white/50 leading-relaxed mb-8">
            Это удобный инструмент для того, чтобы заявить о себе, привлечь внимание потенциальных заказчиков, найти партнёров, подрядчиков или новых членов команды — без лишних барьеров в коммуникации.
          </p>

          {/* TV mockup */}
          <div className="relative flex justify-center mb-8">
            {/* Wall shadow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/60 blur-2xl rounded-full" />
            {/* TV */}
            <div className="relative w-full max-w-[340px]">
              {/* Screen glow */}
              <div className="absolute inset-0 rounded-2xl blur-2xl bg-primary/20 scale-95 opacity-70" />
              <div className="relative rounded-2xl overflow-hidden border-4 border-[#1a1a1a] shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(249,209,72,0.15)]">
                {/* Simulated card on screen */}
                <div className="bg-[#111] aspect-video flex items-center justify-center p-4">
                  <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] rounded-xl border border-white/10 flex gap-4 p-4 items-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center shrink-0">
                      <QrCode className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="h-3 bg-white/40 rounded-full w-3/4 mb-2" />
                      <div className="h-2 bg-white/20 rounded-full w-full mb-1.5" />
                      <div className="h-2 bg-white/20 rounded-full w-2/3 mb-3" />
                      <div className="flex gap-2">
                        <div className="h-1.5 bg-primary/50 rounded-full w-1/3" />
                        <div className="h-1.5 bg-white/15 rounded-full w-1/4" />
                      </div>
                    </div>
                    <div className="w-14 h-14 bg-white/10 rounded-lg border border-white/10 flex items-center justify-center shrink-0">
                      <div className="w-10 h-10 grid grid-cols-3 gap-[2px]">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className={`rounded-[1px] ${i === 4 ? "bg-black" : "bg-white/70"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* TV stand */}
              <div className="flex justify-center">
                <div className="w-10 h-3 bg-[#1a1a1a] rounded-b-sm" />
              </div>
              <div className="flex justify-center">
                <div className="w-20 h-1.5 bg-[#1a1a1a] rounded-full" />
              </div>
              {/* Wall shadow below stand */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-3 bg-black/40 blur-xl rounded-full" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <div className="font-display text-3xl font-black text-primary">2 000 ₽</div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">оформление после оплаты</div>
            </div>
            <a
              href="https://events.nethouse.ru/buy_tickets/135311/258506.258509.258512.317195"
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

function FeatureCard({ feature, isFirstRow }) {
  const Icon = feature.icon;
  const [showQrPopup, setShowQrPopup] = useState(false);

  // Parse description for markdown-like bold syntax
  const parseDesc = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const descWithNewlines = feature.desc.split('\n');

  return (
    <div className={`rounded-2xl p-6 hover:border-primary/30 transition-colors flex flex-col gap-4 group relative border overflow-hidden ${isFirstRow ? "min-h-0" : ""} ${
    feature.highlight ?
    "bg-[#1a0a2e] border-[#7c3aed]/60" :
    "bg-[#0a0a0a] border-white/10"}`
    }>
      {feature.image &&
      <img src={feature.image} alt={feature.title} className="absolute inset-0 w-full h-full object-cover opacity-30" />
      }
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30" />
      {feature.id === "01" &&
      <img src="https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/2ac07ec0b_f_62564a2c35572acf11.jpg" alt="VidMK" className="absolute bottom-4 right-4 h-6 opacity-30 z-10" />
      }
      <div className="flex items-start gap-4 relative z-10">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
        feature.highlight ?
        "bg-[#7c3aed]/20" :
        "bg-primary/10"}`
        }>
          <Icon className={`w-5 h-5 ${feature.highlight ? "text-[#c4b5fd]" : "text-primary"}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className={`text-[10px] tracking-[.15em] uppercase font-bold ${
            feature.highlight ? "text-[#c4b5fd]" : "text-primary"}`
            }>
              {feature.tag}
            </div>
          </div>
          <h3 className="font-display text-sm font-bold uppercase tracking-tight leading-tight">{feature.title}</h3>
        </div>
      </div>
      <div className="text-xs text-white/45 leading-relaxed flex-1 relative z-10">
        {descWithNewlines.map((line, i) =>
        <div key={i}>
            {parseDesc(line)}
          </div>
        )}
        {feature.id === "01" && (
          <a href="/pitching" className="inline-flex items-center gap-1 text-primary font-bold text-xs uppercase tracking-wider hover:text-white transition-colors mt-1">
            → Страница питчинга
          </a>
        )}
      </div>
      {feature.id === "07" && (
        <button
          onClick={() => setShowQrPopup(true)}
          className="text-[10px] text-primary/70 hover:text-primary transition-colors underline underline-offset-2 text-left relative z-10 w-fit"
        >
          Подробнее →
        </button>
      )}
      {feature.badge &&
      <div className="flex justify-end relative z-10">
          <span className={`text-[9px] font-bold px-2.5 py-1 rounded-full text-[#c3b4fc] bg-[#6600ff]/20 ${
        feature.badge === "Эксклюзив" ?
        "" :
        feature.badge === "PRO / VIP" ?
        "bg-primary/20 text-primary" :
        "bg-white/10 text-white/60"}`
        }>
            {feature.badge}
          </span>
        </div>
      }
      {showQrPopup && <QrCardPopup onClose={() => setShowQrPopup(false)} />}
    </div>);

}

export default function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
          <span className="w-8 h-px bg-primary" />Что есть на форуме
        </span>
        <h2 className="font-display text-[clamp(28px,4vw,64px)] leading-[1] tracking-tight uppercase font-black mb-3">
          9 особенностей <span className="text-primary">форума</span>
        </h2>
        <p className="text-base text-white/50 mb-10 max-w-[650px] leading-relaxed">
          VidMK26 спроектирован как набор инструментов: каждая зона — это конкретная польза, которую вы уносите с собой в виде контактов, знаний и контрактов.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEFAULT_FEATURES.map((f) =>
          <FeatureCard key={f.id} feature={f} isFirstRow={f.id <= "3"} />
          )}
        </div>
      </div>
    </section>);

}