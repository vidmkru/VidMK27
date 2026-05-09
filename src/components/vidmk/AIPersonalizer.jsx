import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Sparkles, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

const FORUM_CONTEXT = `
VidMK26 — крупнейший в России форум создателей видеоконтента и видеомаркетинга.
Дата: 29–30 мая 2026 года. Место: Soluxe Hotel Moscow, Москва.
Масштаб: 3000+ участников офлайн, 5000+ зрителей онлайн, 200+ спикеров на сцене, 400+ блогеров на площадке, 8 залов параллельно.

ЗАЛЫ И НАПРАВЛЕНИЯ:
- Видеопроизводство и продакшн: съёмка, монтаж, кинопроизводство
- Видеомаркетинг и продвижение: Reels, YouTube Shorts, TikTok, стратегии
- AI и нейросети в видео: генерация, автоматизация, AI-аватары
- Influence-маркетинг: работа с блогерами, UGC, брендированный контент
- Зал инвестиций: питчинг проектов, поиск финансирования
- Нетворкинг: встречи брендов, агентств, продакшнов, блогеров
- Корпоративный видеомаркетинг: B2B-контент, внутренние коммуникации
- Зал менторов: личные консультации от топ-спикеров

КТО ПРИХОДИТ: маркетологи и CMO, видеопродакшны, блогеры, контент-менеджеры, SMM, инвесторы, продюсеры, CEO, HR, PR-специалисты.

БИЛЕТЫ: Standart (8 900 ₽), PRO (16 900 ₽), VIP (59 900 ₽). При покупке 4+ билетов — скидка 15%.

104 ПРИЧИНЫ ПРИЙТИ НА VIDMK26 (из официального документа форума):
1. Создать новые команды
2. Вдохновиться, получить заряд энергии
3. Получить новые знания
4. Получить новый взгляд на привычные вещи, расширить сознание
5. Увидеться со значимыми людьми
6. Получить честную обратную связь о своей работе
7. Увидеть и протестировать новую технику
8. Пообщаться с участниками из Китая
9. Найти инвестора
10. Выбрать образовательное учреждение
11. Получить скидку на покупку и аренду оборудования
12. Расширить продуктовую линейку
13. Познакомиться с клиентами и получить от них предложения
14. Найти наставника / стать наставником
15. Понять в каком направлении двигаться дальше
16. Поделиться своим опытом с коллегами
17. Выступить как эксперт
18. Повлиять на индустрию
19. Получить практику (например, в съемке)
20. Заработать как блогер с помощью реферальной программы
21. Получить сертификат об образовании
22. Найти новые идеи для проектов
23. Получить информацию о новых технологиях и ИИ
24. Попасть в закулисье индустрии
25. Прокачать свой питч
26. Защитить проект на питчинге, получить финансирование
27. Найти спикеров и экспертов в свои проекты
28. Создать партнёрства, коллаборации и новые направления бизнеса
29. Закрыть вакансии, найти стажёров и специалистов
30. Получить консультации от наставников в зале Менторов
31. Открыть новые инструменты и продукты
32. Понять с чего начать свой путь, если только на старте
33. Получить пинок к действию
34. Кросс-опылиться с людьми из других индустрий
35. Продвинуть HR-бренд через нетворкинг
36. Пригласить клиентов — форум как нетворкинг-ивент
37. Форум как тимбилдинг — пригласить сотрудников и партнёров
38. Получить мета-знания: о бизнесе, финансах, трендах будущего
39. Растить свой имидж и известность в индустрии
40. Найти продакшн, студию, заказы
41. Оставить контакт и получить новые заказы
42. Выйти из онлайн в реальную жизнь
43. Выявить профессиональные слепые зоны
44. Проверить свою конкурентоспособность
45. Обрести понимание как работают другие роли в индустрии
46. Обозреть всю индустрию с высоты
47. На лету протестировать гипотезы
48. Слушая других, разобрать личные профессиональные кризисы
49. Тусовка, веселье и вечеринка (Preparty + AfterParty)
50. Поднять статус в своём окружении
51. Получить новых подписчиков в соцсети
52. Попасть в контент других (рилсы, сторис) и прокачать узнаваемость
53. Найти ресурсы для реализации творческих проектов
54. Закрыть много потребностей в одном месте, очень концентрированно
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

Задача: составь персонализированный список причин прийти на VidMK26 ИМЕННО для этой роли.

Формат ответа — строго такой:

**[КАТЕГОРИЯ 1]**
• **Ключевой тезис** — краткое пояснение (1 строка)
• **Ключевой тезис** — краткое пояснение
• **Ключевой тезис** — краткое пояснение

**[КАТЕГОРИЯ 2]**
• **Ключевой тезис** — краткое пояснение
...

Правила:
- 3–4 категории (например: НЕТВОРКИНГ, ЗНАНИЯ, БИЗНЕС, КАРЬЕРА — подбери сам под роль)
- В каждой категории 3–5 пунктов
- Каждый пункт: жирный ключевой тезис + тире + одна короткая фраза-пояснение
- Пояснение максимум 10 слов, без воды
- Опирайся на реальные залы, форматы, причины из документа
- Пиши на русском, живо и конкретно`,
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
            <div className="mt-8 bg-primary/5 border border-primary/20 rounded-2xl p-6 text-sm text-white/80 leading-relaxed">
              <ReactMarkdown
                components={{
                  strong: ({ children }) => <strong className="text-white font-bold">{children}</strong>,
                  p: ({ children }) => <p className="mb-3">{children}</p>,
                  ul: ({ children }) => <ul className="space-y-2 mb-4">{children}</ul>,
                  li: ({ children }) => <li className="flex gap-2"><span className="text-primary mt-0.5">•</span><span>{children}</span></li>,
                }}
              >
                {result}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}