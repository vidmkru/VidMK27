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

export default function GallerySection() {
  const featuredImage = GALLERY_IMAGES.find(img => img.featured);
  const gridImages = GALLERY_IMAGES.filter(img => !img.featured);

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr] gap-4" style={{ gridTemplateRows: "auto auto auto" }}>
          {/* Левая часть: большой квадрат на всю высоту */}
          <div className="lg:row-span-3 rounded-3xl overflow-hidden aspect-square lg:aspect-auto">
            <img
              src={featuredImage.src}
              alt={featuredImage.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Справа вверху: два маленьких квадрата */}
          {gridImages.slice(0, 2).map((img) => (
            <div key={img.id} className="rounded-2xl overflow-hidden aspect-square">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}

          {/* Справа в середине: горизонтальный двойной квадрат */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden aspect-video">
            <img
              src={gridImages[2]?.src}
              alt={gridImages[2]?.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Справа внизу: два маленьких квадрата */}
          {gridImages.slice(3, 5).map((img) => (
            <div key={img.id} className="rounded-2xl overflow-hidden aspect-square">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}