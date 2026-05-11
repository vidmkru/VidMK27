import React, { useEffect, useState, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Upload, User, Plus, Trash2, Link } from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

function InlineEdit({ value, onChange, className, placeholder }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => { if (editing) inputRef.current?.focus(); }, [editing]);

  const commit = () => {
    setEditing(false);
    if (draft !== value) onChange(draft);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={draft}
        onChange={e => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={e => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setDraft(value); setEditing(false); } }}
        className={`bg-black/70 border border-primary rounded px-1 outline-none w-full ${className}`}
        placeholder={placeholder}
      />
    );
  }

  return (
    <span
      onClick={() => { setDraft(value); setEditing(true); }}
      className={`cursor-text hover:underline decoration-primary underline-offset-2 ${className}`}
      title="Нажмите для редактирования"
    >
      {value || <span className="opacity-40">{placeholder}</span>}
    </span>
  );
}

function SpeakerCard({ speaker, onPhotoUpload, onUpdate, onDelete, isAdmin, dragHandleProps }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState(false);
  const [urlDraft, setUrlDraft] = useState("");
  const urlInputRef = useRef(null);

  useEffect(() => { if (urlInput) urlInputRef.current?.focus(); }, [urlInput]);

  const handleUrlSave = async () => {
    const url = urlDraft.trim();
    if (url) {
      await base44.entities.Speaker.update(speaker.id, { photo_url: url });
      onPhotoUpload(speaker.id, url);
    }
    setUrlInput(false);
    setUrlDraft("");
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await base44.entities.Speaker.update(speaker.id, { photo_url: file_url });
      onPhotoUpload(speaker.id, file_url);
    } finally {
      setUploading(false);
    }
  };

  const handleField = async (field, val) => {
    await base44.entities.Speaker.update(speaker.id, { [field]: val });
    onUpdate(speaker.id, { [field]: val });
  };

  return (
    <div className="aspect-[3/4] rounded-[14px] bg-gradient-to-b from-[#161616] to-[#080808] border border-white/10 relative overflow-hidden flex flex-col justify-end hover:border-primary transition-all group cursor-pointer">
      {speaker.photo_url ? (
        <img src={speaker.photo_url} alt={speaker.name} className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <User className="w-12 h-12 text-white/15" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

      {isAdmin && (
        <>
          {/* Drag handle */}
          <div
            {...dragHandleProps}
            className="absolute inset-x-0 top-0 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing z-20"
            title="Перетащить"
          >
            <div className="flex gap-0.5">
              {[0,1,2,3,4,5].map(i => (
                <div key={i} className="w-0.5 h-3 bg-white/50 rounded-full" />
              ))}
            </div>
          </div>

          {/* URL input popup */}
          {urlInput && (
            <div className="absolute inset-x-2 top-12 z-30 flex gap-1">
              <input
                ref={urlInputRef}
                value={urlDraft}
                onChange={e => setUrlDraft(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") handleUrlSave(); if (e.key === "Escape") { setUrlInput(false); setUrlDraft(""); } }}
                placeholder="https://..."
                className="flex-1 text-[11px] bg-black/90 border border-primary rounded px-2 py-1 outline-none text-white placeholder-white/30"
              />
              <button onClick={handleUrlSave} className="text-[10px] bg-primary text-black font-bold px-2 rounded">OK</button>
            </div>
          )}

          {/* Upload file button */}
          <button
            onClick={() => inputRef.current?.click()}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:border-primary hover:text-black text-white z-20"
            title="Загрузить фото"
          >
            {uploading ? (
              <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
          </button>

          {/* URL link button */}
          <button
            onClick={() => { setUrlDraft(speaker.photo_url || ""); setUrlInput(v => !v); }}
            className="absolute top-12 right-3 w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:border-primary hover:text-black text-white z-20"
            title="Вставить ссылку на фото"
          >
            <Link className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onDelete(speaker.id)}
            className="absolute top-3 left-3 w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 hover:border-red-600 text-white z-20"
            title="Удалить спикера"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </>
      )}

      <div className="relative z-10 p-4">
        {isAdmin ? (
          <>
            <InlineEdit
              value={speaker.name}
              onChange={v => handleField("name", v)}
              className="font-display text-[13px] text-white font-bold uppercase leading-tight tracking-tight block"
              placeholder="Имя спикера"
            />
            <InlineEdit
              value={speaker.role || ""}
              onChange={v => handleField("role", v)}
              className="text-[11px] text-white/55 mt-1.5 tracking-wider block"
              placeholder="Должность / описание"
            />
          </>
        ) : (
          <>
            <div className="font-display text-[13px] text-white font-bold uppercase leading-tight tracking-tight">{speaker.name}</div>
            {speaker.role && <div className="text-[11px] text-white/55 mt-1.5 tracking-wider">{speaker.role}</div>}
          </>
        )}
      </div>
    </div>
  );
}

export default function Speakers({ appearance = ["Biz"] }) {
  const [speakers, setSpeakers] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true, appearance: { $in: appearance } }, "order", 50).then(setSpeakers);
    base44.auth.me().then(user => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
  }, [appearance]);

  const handlePhotoUpload = (id, url) => {
    setSpeakers(prev => prev.map(s => s.id === id ? { ...s, photo_url: url } : s));
  };

  const handleUpdate = (id, fields) => {
    setSpeakers(prev => prev.map(s => s.id === id ? { ...s, ...fields } : s));
  };

  const handleDelete = async (id) => {
    await base44.entities.Speaker.delete(id);
    setSpeakers(prev => prev.filter(s => s.id !== id));
  };

  const handleAdd = async () => {
    setAdding(true);
    const newSpeaker = await base44.entities.Speaker.create({
      name: "Новый спикер",
      role: "",
      is_active: true,
      order: speakers.length + 1,
    });
    setSpeakers(prev => [...prev, newSpeaker]);
    setAdding(false);
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    const from = result.source.index;
    const to = result.destination.index;
    if (from === to) return;

    const reordered = [...speakers];
    const [moved] = reordered.splice(from, 1);
    reordered.splice(to, 0, moved);
    setSpeakers(reordered);

    // Persist new order
    await Promise.all(
      reordered.map((s, i) => base44.entities.Speaker.update(s.id, { order: i + 1 }))
    );
  };

  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-7 flex-wrap gap-4">
          <div className="max-w-[900px]">
            <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
              <span className="w-8 h-px bg-primary" />Спикеры и блогеры
            </span>
            <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
              <span className="text-primary">200+</span> спикеров,<br /> с каждым — можно поговорить.
            </h2>
          </div>
          {isAdmin && (
            <button
              onClick={handleAdd}
              disabled={adding}
              className="inline-flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors disabled:opacity-50"
            >
              <Plus className="w-4 h-4" /> Добавить спикера
            </button>
          )}
        </div>

        {speakers.length === 0 ? (
          <div className="mt-12 text-center py-16 border border-dashed border-white/15 rounded-2xl text-white/30 text-sm">
            Спикеры пока не добавлены. {isAdmin ? "Нажмите «Добавить спикера» выше." : "Добавьте их через панель управления."}
          </div>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="speakers" direction="horizontal">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mt-4"
                >
                  {speakers.map((s, index) => (
                    <Draggable key={s.id} draggableId={s.id} index={index} isDragDisabled={!isAdmin}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          style={{
                            ...provided.draggableProps.style,
                            opacity: snapshot.isDragging ? 0.85 : 1,
                          }}
                        >
                          <SpeakerCard
                            speaker={s}
                            onPhotoUpload={handlePhotoUpload}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            isAdmin={isAdmin}
                            dragHandleProps={provided.dragHandleProps}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                  <a
                    href="https://rasp.vidmk.ru/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aspect-[3/4] rounded-[14px] bg-primary border border-primary flex items-center justify-center text-black p-5 text-center hover:bg-white transition-colors"
                  >
                    <div>
                      <div className="font-display text-4xl font-black leading-none">200+</div>
                      <div className="text-xs font-bold tracking-wider uppercase mt-2">полный список на форуме</div>
                      <div className="text-[10px] font-bold tracking-wider uppercase mt-3 underline underline-offset-2">rasp.vidmk.ru →</div>
                    </div>
                  </a>
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </div>
    </section>
  );
}