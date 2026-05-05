import React, { useEffect, useState, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Upload, User } from "lucide-react";

function SpeakerCard({ speaker, onPhotoUpload, isAdmin }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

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

  return (
    <div className="aspect-[3/4] rounded-[14px] bg-gradient-to-b from-[#161616] to-[#080808] border border-white/10 relative overflow-hidden flex flex-col justify-end hover:border-primary hover:-translate-y-1 transition-all group cursor-pointer">
      {/* Photo */}
      {speaker.photo_url ? (
        <img
          src={speaker.photo_url}
          alt={speaker.name}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <User className="w-12 h-12 text-white/15" />
        </div>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      {/* Upload button — only for admins */}
      {isAdmin && (
        <>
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
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </>
      )}

      {/* Name & role */}
      <div className="relative z-10 p-4">
        <div className="font-display text-[13px] text-white font-bold uppercase leading-tight tracking-tight">{speaker.name}</div>
        {speaker.role && <div className="text-[11px] text-white/55 mt-1.5 tracking-wider">{speaker.role}</div>}
      </div>
    </div>
  );
}

export default function Speakers() {
  const [speakers, setSpeakers] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    base44.entities.Speaker.filter({ is_active: true }, "order", 50).then(setSpeakers);
    base44.auth.me().then(user => {
      if (user?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
  }, []);

  const handlePhotoUpload = (id, url) => {
    setSpeakers(prev => prev.map(s => s.id === id ? { ...s, photo_url: url } : s));
  };

  return (
    <section id="speakers" className="py-20 md:py-28 bg-[#050505]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[900px]">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-5">
            <span className="w-8 h-px bg-primary" />09 / Спикеры и блогеры
          </span>
          <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-7">
            <span className="text-primary">200+</span> спикеров,<br /> с каждым — можно поговорить.
          </h2>
        </div>

        {speakers.length === 0 ? (
          <div className="mt-12 text-center py-16 border border-dashed border-white/15 rounded-2xl text-white/30 text-sm">
            Спикеры пока не добавлены. Добавьте их через панель управления.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mt-12">
            {speakers.map((s) => (
              <SpeakerCard key={s.id} speaker={s} onPhotoUpload={handlePhotoUpload} isAdmin={isAdmin} />
            ))}
            <div className="aspect-[3/4] rounded-[14px] bg-primary border border-primary flex items-center justify-center text-black p-5 text-center">
              <div>
                <div className="font-display text-4xl font-black leading-none">200+</div>
                <div className="text-xs font-bold tracking-wider uppercase mt-2">полный список на форуме</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}