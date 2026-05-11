import React from "react";

const GALLERY_IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    alt: "Зал инвестиций",
    featured: true
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1540575467063-178f50002c4b?w=300&h=300&fit=crop",
    alt: "Участники форума"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1553531088-d7fcb6b2a7f4?w=300&h=300&fit=crop",
    alt: "Спикер выступает"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=300&fit=crop",
    alt: "Аудитория слушает"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1540575467063-178f50002c4b?w=300&h=300&fit=crop",
    alt: "Презентация"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1553531088-d7fcb6b2a7f4?w=300&h=300&fit=crop",
    alt: "Нетворкинг"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=300&fit=crop",
    alt: "Встреча инвесторов"
  }
];

export default function EventGallery() {
  const featuredImage = GALLERY_IMAGES.find(img => img.featured);
  const gridImages = GALLERY_IMAGES.filter(img => !img.featured);

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Галерея <span className="text-primary">события</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
          {/* Левая часть: большой прямоугольник */}
          <div className="lg:col-span-2 lg:row-span-2 rounded-3xl overflow-hidden aspect-[3/4] lg:aspect-auto border-4 border-primary">
            <img
              src={featuredImage.src}
              alt={featuredImage.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Справа вверху слева: маленький квадрат */}
          <div className="rounded-2xl overflow-hidden aspect-square border-4 border-primary">
            <img
              src={gridImages[0]?.src}
              alt={gridImages[0]?.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Справа вверху справа: большой горизонтальный */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden aspect-video border-4 border-primary">
            <img
              src={gridImages[1]?.src}
              alt={gridImages[1]?.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Справа внизу: три маленьких элемента в ряд */}
          {gridImages.slice(2, 5).map((img) => (
            <div key={img.id} className="lg:col-span-1 rounded-2xl overflow-hidden aspect-square border-4 border-primary">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}