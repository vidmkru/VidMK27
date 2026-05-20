import React, { useState } from "react";
import { MessageSquare, AlertTriangle, CheckCircle, ExternalLink } from "lucide-react";

export default function CityChats({ records = [] }) {
  const [reported, setReported] = useState({});

  const chats = records.filter(r => r.chat_url).map(r => ({
    title: r.name,
    url: r.chat_url,
  }));

  if (chats.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs uppercase tracking-wider text-white/40 mb-1">Чаты города</p>
      {chats.map((chat, i) => (
        <div
          key={i}
          className="flex items-center gap-2 rounded-xl px-4 py-3 border border-white/10 bg-white/5 transition-colors"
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

          {!reported[i] ? (
            <button
              onClick={() => setReported(prev => ({ ...prev, [i]: true }))}
              title="Сообщить о недействительной ссылке"
              className="ml-1 text-white/20 hover:text-yellow-400 transition-colors shrink-0"
            >
              <AlertTriangle className="w-4 h-4" />
            </button>
          ) : (
            <CheckCircle className="w-4 h-4 text-green-400 shrink-0" title="Спасибо за сообщение!" />
          )}
        </div>
      ))}
    </div>
  );
}