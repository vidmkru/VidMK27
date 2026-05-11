import React from "react";

const PHOTOS = [
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/83e303ba5_DSC_26772.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/47fe72786_DSC_02052.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/7b51bae47_757A2270.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/bc60db111_DSC_00282.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/d2cdfd924_757A1564.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/0e4a1d70a_757A2259.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/5320e99a7_DSC_03482.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/dadf05a51_757A1999.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/68e881957_image.png"
];

export default function GallerySection() {
  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-14">
          Атмосфера <span className="text-primary">форума</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {PHOTOS.map((photo, idx) => (
            <div key={idx} className="aspect-video rounded-2xl overflow-hidden group cursor-default">
              <img
                src={photo}
                alt={`VidMK event photo ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}