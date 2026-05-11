import React from "react";

const GalleryGrid = ({ images = [] }) => {
  const galleryImages = images.length > 0 ? images : [
    { src: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=80", alt: "Main image" },
    { src: "https://images.unsplash.com/photo-1596557092965-ba513cc89f65?w=1200&q=80", alt: "Top right image" },
    { src: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&q=80", alt: "Bottom 1" },
    { src: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=400&q=80", alt: "Bottom 2" },
    { src: "https://images.unsplash.com/photo-1606924842584-bbb47f4a7e8b?w=400&q=80", alt: "Bottom 3" },
    { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80", alt: "Bottom 4" }
  ];

  const mainImage = galleryImages[0];
  const rightTopImage = galleryImages[1];
  const rightBottomImages = galleryImages.slice(2, 6);

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Галерея <span className="text-primary">форума</span>
        </h2>
        
        <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px] w-full">
          {/* Main image on the left */}
          <div className="col-span-1 row-span-2 overflow-hidden rounded-2xl">
            <img
              src={mainImage.src}
              alt={mainImage.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Top right wide image */}
          {rightTopImage && (
            <div className="col-span-3 overflow-hidden rounded-2xl">
              <img
                src={rightTopImage.src}
                alt={rightTopImage.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          {/* Bottom right grid of images */}
          {rightBottomImages.length > 0 && (
            <div className="col-span-3 grid grid-cols-4 gap-4">
              {rightBottomImages.map((image, index) => (
                <div key={index} className="col-span-1 overflow-hidden rounded-2xl">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GalleryGrid;