import React from "react";

export default function CrisisTransition() {
  return (
    <section className="relative h-[400px] md:h-[500px] flex items-center overflow-hidden bg-black">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/5e8e7444d_OA6_0123_resized.jpg')",
        }}
      />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-[700px]">
          <h2 className="font-display text-[clamp(32px,6vw,72px)] leading-[1.1] tracking-tight uppercase font-black text-white mb-6">
            Кризис в<br />индустрии.
          </h2>
          <p className="font-display text-[clamp(24px,4vw,48px)] leading-[1.1] tracking-tight uppercase font-black text-primary">
            Меняемся вместе.
          </p>
        </div>
      </div>
    </section>
  );
}