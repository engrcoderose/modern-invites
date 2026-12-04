import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";
import { desktopHeroSlides, mobileHeroSlides } from "./hero-media";

const portrait19 = r2Photo("landscapes/ab-prenup-19-v1.webp");
const portraitNight = r2Photo("landscapes/p1694636-v1.webp");

const photoStripPhotos: GalleryImage[] = [
  { src: portrait19, alt: "AJ seated by the window with Ben beside her" },
  { src: portraitNight, alt: "AJ and Ben seated together outside at night" },
];

// Show the opposite hero set in the strip, preserving each full composition.
export const mobilePhotoStripPhotos: GalleryImage[] = [...photoStripPhotos, ...desktopHeroSlides];
export const desktopPhotoStripPhotos: GalleryImage[] = [
  ...photoStripPhotos,
  ...mobileHeroSlides.map(photo => ({ ...photo, src: photo.mobileSrc ?? photo.src })),
];
