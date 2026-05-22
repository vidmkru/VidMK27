import React, { useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function SecretVideoModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary font-bold text-sm px-6 py-3 rounded-full hover:bg-primary/30 hover:border-primary/60 transition-colors uppercase tracking-wide"
      >
        🎬 Секретное видео
      </button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <div className="relative bg-black rounded-2xl overflow-hidden border border-white/10">
                {/* Close button */}
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                {/* Video */}
                <div className="aspect-video">
                  <iframe
                    src="https://kinescope.io/fJqEPNdu4BBW3n2t4QnQMH"
                    frameBorder="0"
                    allowFullScreen
                    className="w-full h-full"
                    title="Секретное видео VidMK26"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}