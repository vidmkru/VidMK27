import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const ITEMS = [
  { q: "Кто именно будет на форуме?", a: "3000+ участников офлайн: маркетинг-директора, бренд-менеджеры, продюсеры, 200+ блогеров с подтверждённой аудиторией от 100k до 10M подписчиков." },
  { q: "Что входит в «приоритет в B2B Match Zone»?", a: "Доступ к системе матчинга за 14 дней до форума: список всех блогеров, фильтр по нише и бюджету. До 24 слотов по 15 минут." },
  { q: "Можно ли оформить участие от юрлица?", a: "Да. Договор, счёт, акт, УПД. Работаем с ООО, ИП, бюджетными организациями. Возможна рассрочка 50/50." },
  { q: "Что если не наберу ROI от форума?", a: "На этапе брони мы собираем brief: какие контакты нужны, какая ниша. Если нет ни одного целевого контакта — возвращаем разницу до пакета «Стенд»." },
  { q: "Можно ли подключиться онлайн?", a: "Да — есть онлайн-трансляция всех залов и записи на платформе. Но B2B Match Zone — только офлайн." },
  { q: "Есть ли эксклюзивность по нише?", a: "У пакета «Партнёр» — да. Для «Интеграции» — 2 бренда на нишу. Для «Стенда» — без ограничений." },
  { q: "Сколько времени занимает подготовка стенда?", a: "Мы делаем 80% работы: конструкция, брендинг, монтаж, демонтаж. Срок подготовки: 3 недели." },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />13 / Частые вопросы
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Что <span className="text-primary">спрашивают</span> бренды.
          </h2>
        </div>
        <div className="max-w-[900px] mx-auto mt-14">
          <Accordion type="single" collapsible defaultValue="item-0">
            {ITEMS.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-white/10 py-2">
                <AccordionTrigger className="text-left font-display text-lg uppercase font-bold tracking-tight hover:no-underline [&[data-state=open]>svg]:text-primary">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] text-white/55 leading-relaxed pr-10">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}