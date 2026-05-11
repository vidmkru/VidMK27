import React from "react";

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop", span: "col-span-2 row-span-2" },
  { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop", span: "col-span-1 row-span-1" },
  { url: "https://images.unsplash.com/photo-1519671482677-504be0271f31?w=500&h=300&fit=crop", span: "col-span-2 row-span-1" },
  { url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=300&fit=crop", span: "col-span-1 row-span-1" },
  { url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=300&fit=crop", span: "col-span-1 row-span-1" },
  { url: "https://images.unsplash.com/photo-1514790193917-abccf51b7270?w=300&h=300&fit=crop", span: "col-span-1 row-span-1" },
];

export default function EventGallery() {
  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Галерея <span className="text-primary">события</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {GALLERY_IMAGES.map((image, idx) => (
            <div
              key={idx}
              className={`${image.span} rounded-[16px] overflow-hidden border-4 border-primary cursor-pointer group hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
            >
              <img
                src={image.url}
                alt={`Галерея событий ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}