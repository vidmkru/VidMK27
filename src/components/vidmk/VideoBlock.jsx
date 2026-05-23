import React from "react";

export default function VideoBlock({ videoUrl = "https://kinescope.io/bYDwGsgr1yX4Z7vHZ4tG4S" }) {
  return (
    <section className="py-8 md:py-12 bg-black">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10">
          <iframe
            src={videoUrl}
            title="VidMK26 Video"
            className="w-full h-full"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}