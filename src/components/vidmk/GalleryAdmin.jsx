import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Trash2, Plus, LayoutGrid } from "lucide-react";
import { base44 } from "@/api/base44Client";

const ASPECTS = ["aspect-[4/3]", "aspect-[16/9]", "aspect-[3/4]", "aspect-[1/1]"];
const ASPECT_LABELS = { "aspect-[4/3]": "4:3", "aspect-[16/9]": "16:9", "aspect-[3/4]": "3:4 (portrait)", "aspect-[1/1]": "1:1" };
const COLS_MOBILE = 2;
const COLS_DESKTOP = 3;

function buildCols(photos, layout, cols = 3) {
  const columns = Array.from({ length: cols }, () => []);
  photos.forEach((photo, i) => {
    const col = i % cols;
    const aspect = layout[i]?.aspect ?? "aspect-[4/3]";
    columns[col].push({ photo, i, aspect });
  });
  return columns;
}

export default function GalleryAdmin({ initialPhotos, initialLayout, galleryId, mobileLayout, desktopLayout }) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [layout, setLayout] = useState(initialLayout);
  const [isAdmin, setIsAdmin] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [adminSelected, setAdminSelected] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef();
  
  // Use provided configs or defaults
  const mobileConfig = mobileLayout || { cols: COLS_MOBILE };
  const desktopConfig = desktopLayout || { cols: COLS_DESKTOP };

  useEffect(() => {
    base44.auth.me().then((u) => {
      if (u?.role === "admin") setIsAdmin(true);
    }).catch(() => {});
  }, []);

  // Persist to localStorage by galleryId
  useEffect(() => {
    localStorage.setItem(`gallery_photos_${galleryId}`, JSON.stringify(photos));
    localStorage.setItem(`gallery_layout_${galleryId}`, JSON.stringify(layout));
  }, [photos, layout]);

  const handleKey = (e) => {
    if (lightbox === null) return;
    if (e.key === "ArrowRight") setLightbox((l) => (l + 1) % photos.length);
    if (e.key === "ArrowLeft") setLightbox((l) => (l - 1 + photos.length) % photos.length);
    if (e.key === "Escape") { setLightbox(null); setAdminSelected(null); }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, photos.length]);

  const handlePhotoClick = (i) => {
    if (isAdmin) {
      setAdminSelected(i === adminSelected ? null : i);
    } else {
      setLightbox(i);
    }
  };

  const handleDelete = (i) => {
    const newPhotos = photos.filter((_, idx) => idx !== i);
    const newLayout = layout.filter((_, idx) => idx !== i).map((item, idx) => ({
      ...item,
      col: idx % desktopConfig.cols,
    }));
    setPhotos(newPhotos);
    setLayout(newLayout);
    setAdminSelected(null);
  };

  const handleAspectChange = (i, aspect) => {
    const newLayout = layout.map((item, idx) => idx === i ? { ...item, aspect } : item);
    setLayout(newLayout);
  };

  const handleAddPhotos = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(
        files.map(async (file) => {
          const { file_url } = await base44.integrations.Core.UploadFile({ file });
          return file_url;
        })
      );
      const newPhotos = [...photos, ...urls];
      const newLayout = [
        ...layout,
        ...urls.map((_, i) => ({ col: (photos.length + i) % desktopConfig.cols, aspect: "aspect-[4/3]" })),
      ];
      setPhotos(newPhotos);
      setLayout(newLayout);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const colsMobile = buildCols(photos, layout, mobileConfig.cols);
  const colsDesktop = buildCols(photos, layout, desktopConfig.cols);

  return (
    <section className="py-5 md:py-8 bg-[#050505] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">

        {/* Admin toolbar */}
        {isAdmin && (
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="text-xs text-primary font-bold uppercase tracking-widest">Режим редактирования галереи</span>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 text-xs bg-primary text-black px-3 py-1.5 rounded-full font-bold hover:bg-white transition-colors disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              {uploading ? "Загрузка..." : "Добавить фото"}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleAddPhotos} />
            {adminSelected !== null && (
              <span className="text-xs text-white/50">Выбрано фото #{adminSelected + 1} — выберите действие ↓</span>
            )}
          </div>
        )}

        {/* Admin photo editor panel — mobile and desktop */}
        {isAdmin && adminSelected !== null && (
          <div className="mb-4 p-3 md:p-4 bg-white/5 border border-white/15 rounded-2xl flex flex-col md:flex-row md:items-center md:gap-4 gap-3">
            <img src={photos[adminSelected]} alt="" className="w-16 h-12 md:w-20 md:h-14 object-cover rounded-lg border border-white/20 shrink-0" />
            <div className="flex-1">
              <p className="text-xs text-white/50 mb-2 flex items-center gap-1"><LayoutGrid className="w-3 h-3" /> Пропорции</p>
              <div className="flex gap-2 flex-wrap">
                {ASPECTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => handleAspectChange(adminSelected, a)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                      layout[adminSelected]?.aspect === a
                        ? "bg-primary text-black border-primary font-bold"
                        : "border-white/20 text-white/60 hover:border-primary hover:text-primary"
                    }`}
                  >
                    {ASPECT_LABELS[a]}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 md:gap-1">
              <button
                onClick={() => handleDelete(adminSelected)}
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 text-xs bg-red-600/80 text-white px-3 py-1.5 rounded-full font-bold hover:bg-red-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="md:hidden">Удалить</span>
              </button>
              <button
                onClick={() => setAdminSelected(null)}
                className="flex-1 md:flex-none inline-flex items-center justify-center text-xs text-white/40 hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 transition-colors md:px-0 md:py-0 md:border-0"
              >
                <X className="w-4 h-4 md:hidden" />
                <span className="hidden md:inline">Закрыть</span>
              </button>
            </div>
          </div>
        )}

        {/* Grid — Mobile */}
        <div className="md:hidden grid gap-1" style={{ gridTemplateColumns: `repeat(${mobileConfig.cols}, 1fr)` }}>
          {colsMobile.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-1">
              {col.map(({ photo, i, aspect }) => {
                // On mobile, normalize tall/wide aspects to 4/3 for balanced columns
                const mobileAspect = aspect === "aspect-[16/9]" ? "aspect-[4/3]" : aspect === "aspect-[3/4]" ? "aspect-[4/3]" : aspect;
                return (
                <motion.div
                  key={i}
                  className={`relative ${mobileAspect} overflow-hidden rounded-md cursor-pointer group`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onHoverStart={() => setHoveredIdx(i)}
                  onHoverEnd={() => setHoveredIdx(null)}
                  onClick={() => handlePhotoClick(i)}
                >
                  <motion.img
                    src={photo}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    animate={{
                      scale: hoveredIdx === i ? 1.07 : 1,
                      filter: (hoveredIdx === i || adminSelected === i) ? "brightness(0.65)" : "brightness(1)",
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {isAdmin && adminSelected === i && (
                    <div className="absolute inset-0 border-2 border-primary rounded-lg pointer-events-none" />
                  )}
                  {isAdmin ? (
                    <motion.div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-1 pointer-events-none"
                      animate={{ opacity: hoveredIdx === i || adminSelected === i ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-[10px] text-white/80 font-bold bg-black/60 px-2 py-0.5 rounded-full">
                        {adminSelected === i ? "Выбрано" : "Нажать для выбора"}
                      </span>
                    </motion.div>
                  ) : null}
                </motion.div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Grid — Desktop */}
        <div className="hidden md:grid gap-1" style={{ gridTemplateColumns: `repeat(${desktopConfig.cols}, 1fr)` }}>
          {colsDesktop.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-1">
              {col.map(({ photo, i, aspect }) => (
                <motion.div
                  key={i}
                  className={`relative ${aspect} overflow-hidden rounded-lg cursor-pointer group`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onHoverStart={() => setHoveredIdx(i)}
                  onHoverEnd={() => setHoveredIdx(null)}
                  onClick={() => handlePhotoClick(i)}
                >
                  <motion.img
                    src={photo}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    animate={{
                      scale: hoveredIdx === i ? 1.07 : 1,
                      filter: (hoveredIdx === i || adminSelected === i) ? "brightness(0.65)" : "brightness(1)",
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Admin selected highlight */}
                  {isAdmin && adminSelected === i && (
                    <div className="absolute inset-0 border-2 border-primary rounded-lg pointer-events-none" />
                  )}
                  {/* Normal hover border */}
                  {!isAdmin && (
                    <motion.div
                      className="absolute inset-0 border-2 border-primary rounded-lg md:rounded-xl pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredIdx === i ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  {/* Admin hover icon */}
                  {isAdmin ? (
                    <motion.div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-1 pointer-events-none"
                      animate={{ opacity: hoveredIdx === i || adminSelected === i ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-[10px] text-white/80 font-bold bg-black/60 px-2 py-0.5 rounded-full">
                        {adminSelected === i ? "Выбрано" : "Нажать для выбора"}
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      animate={{ opacity: hoveredIdx === i ? 1 : 0, scale: hoveredIdx === i ? 1 : 0.7 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
                        <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0zM11 8v6M8 11h6" />
                        </svg>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        <p className="text-center text-[10px] text-white/20 mt-3 tracking-wider uppercase">
          {isAdmin ? "Нажмите на фото для выбора (режим редактирования)" : "Нажмите на фото для просмотра"}
        </p>
      </div>

      {/* Lightbox (only for non-admin) */}
      <AnimatePresence>
        {!isAdmin && lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <button
              className="absolute left-3 md:left-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-primary/80 flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l - 1 + photos.length) % photos.length); }}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <motion.img
              key={lightbox}
              src={photos[lightbox]}
              alt=""
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-3 md:right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-primary/80 flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l + 1) % photos.length); }}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${idx === lightbox ? "bg-primary w-4" : "bg-white/30"}`}
                  onClick={(e) => { e.stopPropagation(); setLightbox(idx); }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}