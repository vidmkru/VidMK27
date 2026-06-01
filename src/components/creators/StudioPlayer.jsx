import React, { useState } from "react";

const DAYS = [
  { label: "День 1", id: "0cAmyP7Z3wBqMnmowYtNB7" },
  { label: "День 2", id: "0cAmAgMYEr5Mg8pdMZu3SY" },
];

export default function StudioPlayer() {
  const [active, setActive] = useState(0);

  return (
    <div className="mb-6">
      <div className="flex gap-2 mb-4">
        {DAYS.map((d, i) => (
          <button
            key={d.label}
            onClick={() => setActive(i)}
            className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-colors ${
              active === i
                ? "bg-primary text-black"
                : "border border-white/20 text-white/60 hover:border-primary hover:text-primary"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div className="rounded-2xl overflow-hidden aspect-video border border-white/10">
        <iframe
          key={DAYS[active].id}
          src={`https://kinescope.io/embed/${DAYS[active].id}`}
          className="w-full h-full"
          style={{ border: "none" }}
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
    </div>
  );
}