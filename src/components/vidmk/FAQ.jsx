import React, { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { base44 } from "@/api/base44Client";

const URL_REGEX = /(https?:\/\/[^\s]+)/g;

function renderAnswer(text) {
  return text.split("\n").map((line, li) => (
    <span key={li}>
      {li > 0 && <br />}
      {line.split(URL_REGEX).filter(Boolean).map((part, pi) =>
        URL_REGEX.test(part) ? (
          <a key={pi} href={part} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity break-all">
            {part}
          </a>
        ) : (
          <span key={pi}>{part}</span>
        )
      )}
    </span>
  ));
}

export default function FAQ() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    base44.entities.FAQ.filter({ is_active: true }, "order", 50).then(setItems);
  }, []);

  if (!items.length) return null;

  return (
    <section id="faq" className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Частые вопросы
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            Что <span className="text-primary">спрашивают</span>.
          </h2>
        </div>
        <div className="max-w-[900px] mx-auto mt-14">
          <Accordion type="single" collapsible defaultValue="item-0">
            {items.map((item, i) =>
            <AccordionItem key={item.id} value={`item-${i}`} className="border-b border-white/10">
                <AccordionTrigger className="text-left font-text text-sm uppercase font-semibold tracking-[.08em] hover:no-underline py-4 [&[data-state=open]>svg]:text-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-[14px] text-white/55 leading-relaxed pb-4 pr-8">
                  {renderAnswer(item.answer)}
                </AccordionContent>
              </AccordionItem>
            )}
          </Accordion>
        </div>
      </div>
    </section>);

}