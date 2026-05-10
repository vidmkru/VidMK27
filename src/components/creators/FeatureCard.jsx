import React, { useState } from "react";

export default function FeatureCard({ feature, index, isAdmin, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [tag, setTag] = useState(feature.tag);
  const [ftitle, setFtitle] = useState(feature.title);
  const [desc, setDesc] = useState(feature.desc);

  const handleSave = () => {
    onUpdate({ ...feature, tag: tag.trim(), title: ftitle.trim(), desc: desc.trim() });
    setEditing(false);
  };

  if (editing && isAdmin) {
    return (
      <div className="bg-[#0a0a0a] border border-primary/50 rounded-2xl p-6 flex flex-col gap-3">
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="bg-black/70 border border-primary/50 rounded px-2 py-1 text-[10px] uppercase text-primary font-bold focus:outline-none"
          placeholder="Тег"
        />
        <input
          type="text"
          value={ftitle}
          onChange={(e) => setFtitle(e.target.value)}
          className="bg-black/70 border border-primary/50 rounded px-2 py-1 text-sm font-display font-bold uppercase focus:outline-none"
          placeholder="Заголовок"
        />
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="bg-black/70 border border-primary/50 rounded px-2 py-1 text-xs text-white/80 resize-none h-20 focus:outline-none"
          placeholder="Описание"
        />
        <div className="flex gap-2">
          <button onClick={handleSave} className="flex-1 bg-primary text-black text-xs font-bold py-1 rounded hover:bg-white transition-colors">
            Сохранить
          </button>
          <button onClick={() => setEditing(false)} className="flex-1 bg-white/10 text-white text-xs font-bold py-1 rounded hover:bg-white/20 transition-colors">
            Отмена
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors flex flex-col gap-4 cursor-pointer group"
      onClick={() => isAdmin && setEditing(true)}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <feature.icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="text-[10px] tracking-[.15em] uppercase text-primary font-bold mb-1">{tag}</div>
          <h3 className="font-display text-sm font-bold uppercase tracking-tight leading-tight">{ftitle}</h3>
        </div>
        {isAdmin && <div className="text-xs text-primary/50 group-hover:text-primary transition-colors">✎</div>}
      </div>
    </div>
  );
}