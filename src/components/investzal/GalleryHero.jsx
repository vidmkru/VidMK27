import React from "react";

export default function GalleryHero() {
  const images = [
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f6e02477c_757A2270.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/16da7ce6e_DSC_26772.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a201ca534_DSC_03482.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e313a90d1_DSC_02052.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ab408c248_DSC_00282.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/daea25874_757A2259.jpg",
    "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f61ba79ea_757A1999.jpg",
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px]">
        {/* Large image left */}
        <div className="col-span-1 row-span-2 rounded-xl overflow-hidden">
          <img
            src={images[0]}
            alt="Gallery main"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Large image right top */}
        <div className="col-span-3 row-span-1 rounded-xl overflow-hidden">
          <img
            src={images[1]}
            alt="Gallery top right"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Small images bottom right */}
        {images.slice(2, 6).map((img, idx) => (
          <div key={idx} className="col-span-1 row-span-1 rounded-xl overflow-hidden">
            <img
              src={img}
              alt={`Gallery ${idx + 3}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}