import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, ExternalLink, Info } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function CityChats({ records = [] }) {
  const [brokenMap, setBrokenMap] = useState({});
  const [openTooltip, setOpenTooltip] = useState(null);
  const tooltipRef = useRef(null);

  const chats = records.filter(r => r.chat_url).map(r => ({
    id: r.id,
    title: r.name,
    url: r.chat_url,
    link_broken: r.link_broken || false,
  }));

  // Init brokenMap from records
  useEffect(() => {
    const map = {};
    chats.forEach(c => { map[c.id] = c.link_broken; });
    setBrokenMap(map);
  }, [records]);

  // Close tooltip on outside click
  useEffect(() => {
    const handler = (e) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target)) {
        setOpenTooltip(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleBroken = async (id) => {
    const newVal = !brokenMap[id];
    setBrokenMap(prev => ({ ...prev, [id]: newVal }));
    setOpenTooltip(null);
    await base44.entities.City.update(id, { link_broken: newVal });
  };

  if (chats.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-wider text-white/40 mb-1">Чаты города</p>
      {chats.map((chat) => {
        const isBroken = brokenMap[chat.id];
        const isOpen = openTooltip === chat.id;

        return (
          <div
            key={chat.id}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 border transition-colors ${
              isBroken ? "border-red-500/40 bg-red-500/5" : "border-white/10 bg-white/5"
            }`}
          >
            <MessageSquare className={`w-4 h-4 shrink-0 ${isBroken ? "text-red-400" : "text-primary"}`} />
            <a
              href={chat.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-sm font-semibold text-white hover:text-primary transition-colors truncate"
            >
              {chat.title || "Чат"}
              <ExternalLink className="w-3 h-3 inline ml-1 opacity-50" />
            </a>

            {isBroken && (
              <span className="text-xs text-red-400 font-medium shrink-0">Не работает</span>
            )}

            {/* Info button with tooltip */}
            <div className="relative shrink-0" ref={isOpen ? tooltipRef : null}>
              <button
                onClick={() => setOpenTooltip(isOpen ? null : chat.id)}
                title="Работает ли ссылка?"
                className={`w-6 h-6 flex items-center justify-center rounded-full transition-colors ${
                  isBroken
                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                    : "bg-white/10 text-white/40 hover:text-white/70 hover:bg-white/20"
                }`}
              >
                <Info className="w-3.5 h-3.5" />
              </button>

              {isOpen && (
                <div className="absolute right-0 bottom-8 z-50 bg-[#1a1a1a] border border-white/20 rounded-xl shadow-xl p-3 w-44">
                  <p className="text-xs text-white/60 mb-2 text-center">Ссылка работает?</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => isBroken && toggleBroken(chat.id)}
                      className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${
                        !isBroken
                          ? "bg-green-500 text-white"
                          : "bg-white/10 text-white/50 hover:bg-green-500/30 hover:text-green-400"
                      }`}
                    >
                      Да
                    </button>
                    <button
                      onClick={() => !isBroken && toggleBroken(chat.id)}
                      className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${
                        isBroken
                          ? "bg-red-500 text-white"
                          : "bg-white/10 text-white/50 hover:bg-red-500/30 hover:text-red-400"
                      }`}
                    >
                      Нет
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}