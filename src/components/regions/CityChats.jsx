import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, ExternalLink, Info, AlertTriangle } from "lucide-react";
import { base44 } from "@/api/base44Client";

const BROKEN_THRESHOLD = 3;

export default function CityChats({ records = [] }) {
  const [stateMap, setStateMap] = useState({});
  const [openTooltip, setOpenTooltip] = useState(null);
  const tooltipRef = useRef(null);

  const chats = records.filter(r => r.chat_url).map(r => ({
    id: r.id,
    title: r.name,
    url: r.chat_url,
    link_broken: r.link_broken || false,
    broken_reports: r.broken_reports || 0,
  }));

  useEffect(() => {
    const map = {};
    chats.forEach(c => {
      map[c.id] = { broken: c.link_broken, reports: c.broken_reports };
    });
    setStateMap(map);
  }, [records]);

  useEffect(() => {
    const handler = (e) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target)) {
        setOpenTooltip(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const markBroken = async (id) => {
    const current = stateMap[id] || { broken: false, reports: 0 };
    const newReports = current.broken ? Math.max(0, current.reports - 1) : current.reports + 1;
    const newBroken = !current.broken;
    setStateMap(prev => ({ ...prev, [id]: { broken: newBroken, reports: newReports } }));
    setOpenTooltip(null);
    await base44.entities.City.update(id, { link_broken: newBroken, broken_reports: newReports });
  };

  if (chats.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-wider text-white/40 mb-1">Чаты города</p>
      {chats.map((chat) => {
        const s = stateMap[chat.id] || { broken: chat.link_broken, reports: chat.broken_reports };
        const isBroken = s.broken;
        const reports = s.reports;
        const warnOnly = !isBroken && reports >= BROKEN_THRESHOLD;
        const isOpen = openTooltip === chat.id;

        return (
          <div
            key={chat.id}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 border transition-colors ${
              isBroken
                ? "border-red-500/40 bg-red-500/5"
                : warnOnly
                ? "border-yellow-500/30 bg-yellow-500/5"
                : "border-white/10 bg-white/5"
            }`}
          >
            <MessageSquare className={`w-4 h-4 shrink-0 ${isBroken ? "text-red-400" : warnOnly ? "text-yellow-400" : "text-primary"}`} />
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
            {warnOnly && (
              <span className="flex items-center gap-1 text-xs text-yellow-400/80 font-medium shrink-0">
                <AlertTriangle className="w-3 h-3" />
                Может не работать
              </span>
            )}

            {/* Info button with tooltip */}
            <div className="relative shrink-0" ref={isOpen ? tooltipRef : null}>
              <button
                onClick={() => setOpenTooltip(isOpen ? null : chat.id)}
                title="Работает ли ссылка?"
                className={`w-6 h-6 flex items-center justify-center rounded-full transition-colors ${
                  isBroken
                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                    : warnOnly
                    ? "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30"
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
                      onClick={() => isBroken && markBroken(chat.id)}
                      className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${
                        !isBroken
                          ? "bg-green-500 text-white"
                          : "bg-white/10 text-white/50 hover:bg-green-500/30 hover:text-green-400"
                      }`}
                    >
                      Да
                    </button>
                    <button
                      onClick={() => !isBroken && markBroken(chat.id)}
                      className={`flex-1 text-xs font-bold py-1.5 rounded-lg transition-colors ${
                        isBroken
                          ? "bg-red-500 text-white"
                          : "bg-white/10 text-white/50 hover:bg-red-500/30 hover:text-red-400"
                      }`}
                    >
                      Нет
                    </button>
                  </div>
                  {reports > 0 && (
                    <p className="text-[10px] text-white/25 text-center mt-2">{reports} жалоб</p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}