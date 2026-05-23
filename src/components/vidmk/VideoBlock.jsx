import React from "react";

export default function VideoBlock({ videoUrl = "https://kinescope.io/bYDwGsgr1yX4Z7vHZ4tG4S" }) {
  const urlWithMuted = videoUrl.includes("?") ? `${videoUrl}&muted=true` : `${videoUrl}?muted=true`;

  return (
    <section className="py-8 md:py-12 bg-black">
      <div className="max-w-[900px] mx-auto px-5 md:px-10">
        <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10">
          <iframe
            src={urlWithMuted}
            title="VidMK26 Video"
            className="w-full h-full"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}