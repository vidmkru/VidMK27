import React from "react";
import GalleryAdmin from "./GalleryAdmin";

const DEFAULT_PHOTOS = [
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/74bade1b3_VidMK25_1_DSC01330.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/96709a6d2_VidMK25_1_OA6_0255.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/e94793ecc_VidMK25_1_OA6_0307.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/9be2e20c8_VidMK25_1_OA6_0431.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/63b24a6a8_VidMK25_1_VZG_2256.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/a92a13f58_VidMK25_1_VZG_3926.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/b73804f4a_VidMK25_1_VZG_4398.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/67088e384_VidMK25_1_VZG_4458.jpg",
  "https://media.base44.com/images/public/69f8e73a2f1a54fb3f38d2aa/c60b51287_VidMK25_1_VZG_4504.jpg",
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
];

const GALLERY_ID = "gallery1";

const savedPhotos = (() => {
  try { return JSON.parse(localStorage.getItem(`gallery_photos_${GALLERY_ID}`)) || DEFAULT_PHOTOS; } catch { return DEFAULT_PHOTOS; }
})();
const savedLayout = (() => {
  try { return JSON.parse(localStorage.getItem(`gallery_layout_${GALLERY_ID}`)) || DEFAULT_LAYOUT; } catch { return DEFAULT_LAYOUT; }
})();

export default function PhotoGallery() {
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