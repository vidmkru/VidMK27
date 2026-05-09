import React, { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TicketFormModal({ ticketType, onClose }) {
  const [form, setForm] = useState({
    name: "", name_2: "", phone: "", tg: "", email: "", city: "", about: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Parse UTM params from URL
  const urlParams = new URLSearchParams(window.location.search);
  const utm = {
    utm_source: urlParams.get("utm_source") || "",
    utm_medium: urlParams.get("utm_medium") || "",
    utm_campaign: urlParams.get("utm_campaign") || "",
    utm_content: urlParams.get("utm_content") || "",
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { setError("Необходимо согласие с политикой конфиденциальности"); return; }
    if (!form.name || !form.phone || !form.email) { setError("Заполните обязательные поля: Имя, Телефон, Email"); return; }
    setError("");
    setLoading(true);

    try {
      await fetch("https://vidmk.planfix.ru/webhook/json/Vidmk26_pred", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        mode: "no-cors",
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          name_2: form.name_2,
          phone: form.phone,
          tg: form.tg,
          city: form.city,
          about: form.about,
          formname: ticketType,
          domain: window.location.hostname,
          ...utm,
        }),
      });
    } catch (_) {
      // no-cors — ignore network errors, proceed to redirect
    }

    window.open("https://events.nethouse.ru/buy_tickets/135311", "_blank");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative bg-[#0f0f0f] border border-white/10 rounded-3xl w-full max-w-[480px] max-h-[90vh] overflow-y-auto p-8"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <h2 className="font-display text-2xl font-black uppercase tracking-tight text-white mb-1 pr-10">
            Билет на VidMK26
          </h2>
          <p className="text-xs text-white/40 mb-7 tracking-wider uppercase">{ticketType}</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm text-white/70 mb-1.5 block">Ваше Имя <span className="text-primary">*</span></label>
              <input
                name="name" value={form.name} onChange={handleChange}
                placeholder="Иван"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-white/70 mb-1.5 block">Ваша Фамилия</label>
              <input
                name="name_2" value={form.name_2} onChange={handleChange}
                placeholder="Иванов"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-white/70 mb-1.5 block">Номер телефона <span className="text-primary">*</span></label>
              <input
                name="phone" value={form.phone} onChange={handleChange}
                placeholder="+7 (000) 000-00-00"
                type="tel"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-white/70 mb-1.5 block">Ник в TG</label>
              <input
                name="tg" value={form.tg} onChange={handleChange}
                placeholder="@username"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-white/70 mb-1.5 block">Email <span className="text-primary">*</span></label>
              <input
                name="email" value={form.email} onChange={handleChange}
                placeholder="ivan@example.com"
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-white/70 mb-1.5 block">Город</label>
              <input
                name="city" value={form.city} onChange={handleChange}
                placeholder="Москва"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-white/70 mb-1.5 block">О себе</label>
              <textarea
                name="about" value={form.about} onChange={handleChange}
                placeholder="Кратко о вас или вашем проекте"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-primary transition-colors resize-none"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer mt-1">
              <div
                onClick={() => setAgreed((v) => !v)}
                className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${agreed ? "bg-primary border-primary" : "border-white/30 bg-transparent"}`}
              >
                {agreed && <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
              </div>
              <span className="text-sm text-white/55 leading-relaxed">
                Я соглашаюсь с{" "}
                <a href="https://vidmk.ru/politics" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition-colors">
                  Политикой Конфиденциальности
                </a>
              </span>
            </label>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-black font-bold text-[15px] py-[18px] rounded-full tracking-wider uppercase hover:bg-white transition-colors mt-2 disabled:opacity-60"
            >
              {loading ? "Отправка..." : "Купить билет"}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}