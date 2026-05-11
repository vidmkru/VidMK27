import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Upload, Loader2 } from "lucide-react";

export default function PitchingSpeakers() {
  const [speakers, setSpeakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [uploading, setUploading] = useState({});

  useEffect(() => {
    Promise.all([
      base44.entities.Speaker.filter({ is_active: true, appearance: { $in: ["Pitch"] } }, "order", 100),
      base44.auth.me().then(user => user?.role === 'admin').catch(() => false)
    ]).then(([speakers, admin]) => {
      setSpeakers(speakers);
      setIsAdmin(admin);
    }).finally(() => setLoading(false));
  }, []);

  const handlePhotoUpload = async (speakerId, file) => {
    try {
      setUploading(prev => ({ ...prev, [speakerId]: true }));
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await base44.entities.Speaker.update(speakerId, { photo_url: file_url });
      setSpeakers(prev => prev.map(s => s.id === speakerId ? { ...s, photo_url: file_url } : s));
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading(prev => ({ ...prev, [speakerId]: false }));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Жюри и <span className="text-primary">спикеры</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {speakers.map((speaker) => (
            <div key={speaker.id} className="flex flex-col items-center text-center group">
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-[#0a0a0a] border border-white/10 hover:border-primary/40 transition-colors relative">
                {speaker.photo_url ? (
                  <img
                    src={speaker.photo_url}
                    alt={speaker.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                ) : isAdmin ? (
                  <div className="w-full h-full flex items-center justify-center bg-[#0a0a0a]">
                    <Upload className="w-6 h-6 text-white/30" />
                  </div>
                ) : null}

                {isAdmin && (
                  <label className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handlePhotoUpload(speaker.id, e.target.files[0]);
                        }
                      }}
                      disabled={uploading[speaker.id]}
                      className="hidden"
                    />
                    {uploading[speaker.id] ? (
                      <Loader2 className="w-6 h-6 text-primary animate-spin" />
                    ) : (
                      <Upload className="w-6 h-6 text-primary" />
                    )}
                  </label>
                )}
              </div>
              <h3 className="font-bold text-sm uppercase tracking-tight line-clamp-2 mb-1">
                {speaker.name}
              </h3>
              {speaker.role && (
                <p className="text-xs text-white/50 line-clamp-2">
                  {speaker.role}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}