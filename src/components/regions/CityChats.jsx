import React from "react";
import { MessageSquare, ExternalLink } from "lucide-react";

export default function CityChats({ records = [] }) {
  const chats = records.filter((r) => r.chat_url);

  if (chats.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-wider text-white/40 mb-1">Чаты города</p>
      {chats.map((chat) => {
        const isBroken = !!chat.link_broken;
        return (
          <div
            key={chat.id}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 border transition-colors ${
              isBroken ? "border-red-500/40 bg-red-500/5" : "border-white/10 bg-white/5"
            }`}
          >
            <MessageSquare className={`w-4 h-4 shrink-0 ${isBroken ? "text-red-400" : "text-primary"}`} />
            <a
              href={chat.chat_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-sm font-semibold text-white hover:text-primary transition-colors truncate"
            >
              {chat.name || "Чат"}
              <ExternalLink className="w-3 h-3 inline ml-1 opacity-50" />
            </a>
            {isBroken && <span className="text-xs text-red-400 font-medium shrink-0">Не работает</span>}
          </div>
        );
      })}
    </div>
  );
}
