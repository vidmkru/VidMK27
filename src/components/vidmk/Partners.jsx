import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function Partners() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    base44.entities.Partner.filter({ is_active: true }, "order", 200).then(setCompanies);
  }, []);

  const col1 = companies.slice(0, Math.ceil(companies.length / 3));
  const col2 = companies.slice(Math.ceil(companies.length / 3), Math.ceil(companies.length / 3) * 2);
  const col3 = companies.slice(Math.ceil(companies.length / 3) * 2);

  if (!companies.length) return null;

  return (
    <section id="partners" className="py-20 md:py-28 bg-black border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px] mb-12">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />Партнёры
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
            Эти компании <span className="text-primary">уже с нами</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10">
          {[col1, col2, col3].map((col, ci) => (
            <ul key={ci} className="flex flex-col border-t border-white/10">
              {col.map((c) => (
                <li key={c.id} className="py-1.5 border-b border-white/10 text-[15px] font-text text-white/75 hover:text-primary transition-colors cursor-default">
                  {c.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}