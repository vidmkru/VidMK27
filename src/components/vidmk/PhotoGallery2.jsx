import React from "react";
import GalleryAdmin from "./GalleryAdmin";

const DEFAULT_PHOTOS = [
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/106801d3e_DSC01863.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/cfd3c2452_DSC01986.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/8b845c5f2_DSC02319.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/8113ab099_DSC02325.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/d7896c459_IMG_0431.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/0583031c1_MPH_3901.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/5c82ee6d2_MPH_4101.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/bcb1c34b1_MPH_4159.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/0b9b0ba7d_OA6_1414.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/52c0835d0_VZG_2972.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/7ba1446f0_VZG_3623.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/f975944b7_VZG_6389.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/afb4d38c1_VZG_6911.jpg",
];

const DEFAULT_LAYOUT = [
  { col: 0, aspect: "aspect-[4/3]" },
  { col: 1, aspect: "aspect-[16/9]" },
  { col: 2, aspect: "aspect-[4/3]" },
  { col: 0, aspect: "aspect-[16/9]" },
  { col: 1, aspect: "aspect-[4/3]" },
  { col: 2, aspect: "aspect-[16/9]" },
  { col: 0, aspect: "aspect-[4/3]" },
  { col: 1, aspect: "aspect-[16/9]" },
  { col: 2, aspect: "aspect-[4/3]" },
  { col: 0, aspect: "aspect-[16/9]" },
  { col: 1, aspect: "aspect-[4/3]" },
  { col: 2, aspect: "aspect-[16/9]" },
  { col: 0, aspect: "aspect-[4/3]" },
];

const GALLERY_ID = "gallery2";

const savedPhotos = (() => {
  try { return JSON.parse(localStorage.getItem(`gallery_photos_${GALLERY_ID}`)) || DEFAULT_PHOTOS; } catch { return DEFAULT_PHOTOS; }
})();
const savedLayout = (() => {
  try { return JSON.parse(localStorage.getItem(`gallery_layout_${GALLERY_ID}`)) || DEFAULT_LAYOUT; } catch { return DEFAULT_LAYOUT; }
})();

export default function PhotoGallery2() {
  return (
    <GalleryAdmin
      initialPhotos={savedPhotos}
      initialLayout={savedLayout}
      galleryId={GALLERY_ID}
      mobileLayout={{ cols: 2 }}
      desktopLayout={{ cols: 3 }}
    />
  );
}