import React, { useState } from "react";
import { MessageSquare, AlertTriangle, CheckCircle, ExternalLink } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function CityChats({ city, onCityUpdate }) {
  const [reporting, setReporting] = useState(null); // index чата
  const [reported, setReported] = useState({}); // { index: true }

  const chats = city.chats || [];

  // Для совместимости со старым полем chat_url
  const legacyChat = city.chat_url && chats.length === 0
    ? [{ title: city.name, url: city.chat_url, maybe_inactive: false }]
    : [];

  const allChats = chats.length > 0 ? chats : legacyChat;

  if (allChats.length === 0) return null;

  const handleReport = async (index) => {
    setReporting(index);
    const updatedChats = allChats.map((chat, i) =>
      i === index ? { ...chat, maybe_inactive: true } : chat
    );
    await base44.entities.City.update(city.id, { chats: updatedChats });
    setReported((prev) => ({ ...prev, [index]: true }));
    setReporting(null);
    if (onCityUpdate) onCityUpdate({ ...city, chats: updatedChats });
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-wider text-white/40 mb-1">Чаты города</p>
      {allChats.map((chat, i) => (
        <div
          key={i}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 border transition-colors ${
            chat.maybe_inactive
              ? "border-yellow-500/30 bg-yellow-500/5"
              : "border-white/10 bg-white/5"
          }`}
        >
          <MessageSquare className="w-4 h-4 text-primary shrink-0" />
          <a
            href={chat.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-sm font-semibold text-white hover:text-primary transition-colors truncate"
          >
            {chat.title || "Чат"}
            <ExternalLink className="w-3 h-3 inline ml-1 opacity-50" />
          </a>

          {chat.maybe_inactive && (
            <span className="text-[10px] text-yellow-400 font-bold uppercase shrink-0">
              Возможно неактивна
            </span>
          )}

          {!reported[i] && !chat.maybe_inactive && (
            <button
              onClick={() => handleReport(i)}
              disabled={reporting === i}
              title="Сообщить о недействительной ссылке"
              className="ml-1 text-white/20 hover:text-yellow-400 transition-colors shrink-0"
            >
              {reporting === i ? (
                <div className="w-4 h-4 border-2 border-white/20 border-t-yellow-400 rounded-full animate-spin" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
            </button>
          )}

          {reported[i] && (
            <CheckCircle className="w-4 h-4 text-green-400 shrink-0" title="Спасибо за сообщение!" />
          )}
        </div>
      ))}
    </div>
  );
}