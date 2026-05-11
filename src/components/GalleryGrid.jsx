export default function GalleryGrid() {
  const images = [
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f6e02477c_757A2270.jpg",
      alt: "Gallery image 1",
      span: "row-span-2"
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/16da7ce6e_DSC_26772.jpg",
      alt: "Gallery image 2",
      span: "col-span-3"
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a201ca534_DSC_03482.jpg",
      alt: "Gallery image 3"
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e313a90d1_DSC_02052.jpg",
      alt: "Gallery image 4"
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ab408c248_DSC_00282.jpg",
      alt: "Gallery image 5"
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/daea25874_757A2259.jpg",
      alt: "Gallery image 6"
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f61ba79ea_757A1999.jpg",
      alt: "Gallery image 7"
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[clamp(26px,3.5vw,52px)] leading-[1.05] tracking-tight uppercase font-black mb-12">
          Галерея <span className="text-primary">VidMK26</span>
        </h2>
        
        <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px] w-full">
          {images.map((image, i) => (
            <div
              key={i}
              className={`rounded-2xl overflow-hidden ${image.span || ""} bg-[#0a0a0a] border border-white/10`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}