import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Sparkles, Loader2 } from "lucide-react";

const FORUM_CONTEXT = `
VidMK26 — крупнейший в России форум создателей видеоконтента и видеомаркетинга.
Дата: 29–30 мая 2026 года. Место: Soluxe Hotel Moscow, Москва.
Масштаб: 3000+ участников офлайн, 5000+ зрителей онлайн, 200+ спикеров на сцене, 400+ блогеров на площадке, 8 залов параллельно.

Тематические направления и залы форума:
- Видеопроизводство и продакшн: съёмка, монтаж, кинопроизводство
- Видеомаркетинг и продвижение: Reels, YouTube Shorts, TikTok, стратегии
- AI и нейросети в видео: генерация, автоматизация, AI-аватары
- Influence-маркетинг: работа с блогерами, UGC, брендированный контент
- Зал инвестиций: питчинг проектов, поиск финансирования
- Нетворкинг: встречи брендов, агентств, продакшнов, блогеров
- Корпоративный видеомаркетинг: B2B-контент, внутренние коммуникации
- Зал менторов: личные консультации от топ-спикеров

Кто приходит на форум:
- Маркетологи и CMO из крупных брендов
- Видеопродакшны и агентства
- YouTube/Reels/TikTok блогеры
- Контент-менеджеры и SMM-специалисты
- Инвесторы и продюсеры
- Основатели и CEO, которые хотят внедрить видео в бизнес
- HR и внутрикомы для корпоративного видео
- PR-специалисты

Билеты: Standart (8 900 ₽), PRO (16 900 ₽), VIP (59 900 ₽).
При покупке 4+ билетов — скидка 15% (корпоративный тариф).

Ключевые темы форума 2026:
- Как снимать видео с минимальным бюджетом через AI
- YouTube vs Reels: алгоритмы и стратегии в 2026
- Как бренду работать с блогерами без сливов бюджета
- Performance видео: как измерять ROI
- AI-аватары и генерация видео: тренды и кейсы
- Инвестиции в видеопроекты
- Нетворкинг с топ-агентствами и брендами из топ-500
`;

export default function AIPersonalizer() {
  const [position, setPosition] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!position.trim()) return;
    setLoading(true);
    setResult("");

    try {
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `Ты — помощник по форуму VidMK26. Пользователь указал свою должность: "${position}".

Вот информация о форуме:
${FORUM_CONTEXT}

Напиши персонализированное объяснение (3–5 конкретных пунктов), почему именно этому специалисту стоит прийти на VidMK26. 
Используй конкретные залы, темы, спикерские форматы и сценарии нетворкинга, которые подходят именно для этой роли.
Пиши на русском языке, живо и убедительно, без воды. Каждый пункт — конкретная польза.`,
      });

      setResult(typeof res === "string" ? res : res?.text || JSON.stringify(res));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[800px] mx-auto">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />AI-персонализация
          </span>
          <h2 className="font-display text-[clamp(24px,3.2vw,48px)] leading-[1.05] tracking-tight uppercase font-black mb-4">
            Зачем вам <span className="text-primary">VidMK26</span>?
          </h2>
          <p className="text-base text-white/55 mb-10 leading-relaxed">
            Введите вашу должность — и ИИ объяснит, какую конкретную пользу принесёт вам этот форум.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-3 flex-col sm:flex-row">
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="Например: CMO, видеограф, основатель агентства..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white placeholder-white/30 outline-none focus:border-primary transition-colors"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !position.trim()}
              className="flex items-center justify-center gap-2 bg-primary text-black font-bold text-sm px-7 py-4 rounded-2xl uppercase tracking-wider hover:bg-white transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {loading ? "Думаю..." : "Узнать"}
            </button>
          </form>

          {result && (
            <div className="mt-8 bg-primary/5 border border-primary/20 rounded-2xl p-6 text-sm text-white/80 leading-relaxed whitespace-pre-line">
              {result}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}