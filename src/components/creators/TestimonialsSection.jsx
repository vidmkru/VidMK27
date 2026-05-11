import React, { useEffect, useState, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    base44.entities.Testimonial.filter({ is_active: true }, "order", 100)
      .then((items) => {
        // Shuffle array for random order
        const shuffled = [...items].sort(() => Math.random() - 0.5);
        setTestimonials(shuffled);
      })
      .catch(() => {});
  }, []);

  const scrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 280, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -280, behavior: "smooth" });
    }
  };

  if (testimonials.length === 0) return null;

  return (
    <>
      <section className="py-20 md:py-28 bg-black relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black">
                Отзывы <span className="text-primary">участников</span> прошлых форумов
              </h2>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={scrollPrev}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Назад"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollNext}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Вперёд"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((testimonial, idx) => (
              <motion.button
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (idx % 5) * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                onClick={() => setSelectedVideo(testimonial.video_url)}
                className="group flex-shrink-0 w-[72vw] sm:w-[46vw] md:w-[280px] h-[280px] rounded-2xl overflow-hidden relative cursor-pointer hover:scale-105 transition-transform"
              >
                <img
                  src={testimonial.cover_url}
                  alt="Testimonial"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/80 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <svg className="w-6 h-6 text-black fill-current ml-1" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            ))}
            <div className="flex-shrink-0 w-4 md:w-6" />
          </div>
        </div>
      </section>

      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden">
            <iframe
              src={selectedVideo}
              className="w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}