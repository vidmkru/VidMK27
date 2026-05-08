import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const PHOTOS = [
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/74bade1b3_VidMK25_1_DSC01330.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/96709a6d2_VidMK25_1_OA6_0255.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e94793ecc_VidMK25_1_OA6_0307.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/9be2e20c8_VidMK25_1_OA6_0431.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/63b24a6a8_VidMK25_1_VZG_2256.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a92a13f58_VidMK25_1_VZG_3926.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b73804f4a_VidMK25_1_VZG_4398.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/67088e384_VidMK25_1_VZG_4458.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/c60b51287_VidMK25_1_VZG_4504.jpg",
];

// Masonry layout: assign photos to columns
const LAYOUT = [
  { col: 0, aspect: "aspect-[3/4]" },
  { col: 1, aspect: "aspect-[4/3]" },
  { col: 2, aspect: "aspect-[3/4]" },
  { col: 0, aspect: "aspect-[4/3]" },
  { col: 1, aspect: "aspect-[3/4]" },
  { col: 2, aspect: "aspect-[4/3]" },
  { col: 0, aspect: "aspect-[3/4]" },
  { col: 1, aspect: "aspect-[4/5]" },
  { col: 2, aspect: "aspect-[3/4]" },
];

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const cols = [[], [], []];
  PHOTOS.forEach((photo, i) => {
    cols[LAYOUT[i].col].push({ photo, i, aspect: LAYOUT[i].aspect });
  });

  const handleKey = (e) => {
    if (lightbox === null) return;
    if (e.key === "ArrowRight") setLightbox((l) => (l + 1) % PHOTOS.length);
    if (e.key === "ArrowLeft") setLightbox((l) => (l - 1 + PHOTOS.length) % PHOTOS.length);
    if (e.key === "Escape") setLightbox(null);
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox]);

  return (
    <section className="py-8 md:py-12 bg-[#050505] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-3 text-xs tracking-[.18em] uppercase text-primary font-semibold mb-2">
            <span className="w-8 h-px bg-primary" />VidMK25 — прошлый форум
          </span>
          <h2 className="font-display text-[clamp(18px,2.2vw,32px)] font-black uppercase tracking-tight leading-[1.05]">
            Атмосфера, которую <span className="text-primary">не передать словами.</span>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-3 gap-1.5 md:gap-2">
          {cols.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-1.5 md:gap-2">
              {col.map(({ photo, i, aspect }) => (
                <motion.div
                  key={i}
                  className={`relative ${aspect} overflow-hidden rounded-md md:rounded-lg cursor-pointer group`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onHoverStart={() => setHoveredIdx(i)}
                  onHoverEnd={() => setHoveredIdx(null)}
                  onClick={() => setLightbox(i)}
                >
                  <motion.img
                    src={photo}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    animate={{
                      scale: hoveredIdx === i ? 1.07 : 1,
                      filter: hoveredIdx === i ? "brightness(0.75)" : "brightness(1)",
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Gold border reveal on hover */}
                  <motion.div
                    className="absolute inset-0 border-2 border-primary rounded-lg md:rounded-xl pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIdx === i ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  {/* Zoom icon */}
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
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Hint */}
        <p className="text-center text-xs text-white/20 mt-6 tracking-wider uppercase">Нажмите на фото для просмотра</p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Prev */}
            <button
              className="absolute left-3 md:left-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-primary/80 flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l - 1 + PHOTOS.length) % PHOTOS.length); }}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <motion.img
              key={lightbox}
              src={PHOTOS[lightbox]}
              alt=""
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next */}
            <button
              className="absolute right-3 md:right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-primary/80 flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l + 1) % PHOTOS.length); }}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
              {PHOTOS.map((_, idx) => (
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