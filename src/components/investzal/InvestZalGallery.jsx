export default function InvestZalGallery() {
  const images = [
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f6e02477c_757A2270.jpg",
      rowSpan: 2,
      colSpan: 1
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/16da7ce6e_DSC_26772.jpg",
      rowSpan: 1,
      colSpan: 2
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a201ca534_DSC_03482.jpg",
      rowSpan: 1,
      colSpan: 1
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e313a90d1_DSC_02052.jpg",
      rowSpan: 1,
      colSpan: 1
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/ab408c248_DSC_00282.jpg",
      rowSpan: 1,
      colSpan: 1
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/daea25874_757A2259.jpg",
      rowSpan: 1,
      colSpan: 1
    },
    {
      url: "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f61ba79ea_757A1999.jpg",
      rowSpan: 1,
      colSpan: 1
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid gap-4"
          style={{
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gridTemplateRows: "repeat(2, 1fr)",
            minHeight: "600px"
          }}
        >
          {images.map((image, idx) => (
            <div
              key={idx}
              style={{
                gridRow: `span ${image.rowSpan}`,
                gridColumn: `span ${image.colSpan}`,
              }}
              className="rounded-2xl overflow-hidden border border-white/10 hover:border-primary/40 transition-colors"
            >
              <img
                src={image.url}
                alt={`Gallery ${idx}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}