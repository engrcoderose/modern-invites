import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";

const afterTimeline = r2Photo("photo-breaks/p1705354-v2.webp");
const afterEntourage = r2Photo("photo-breaks/p1705654-v1.webp");
const afterGifts = r2Photo("photo-breaks/p1706002-v1.webp");
const afterOtherDetails = r2Photo("photo-breaks/p1705404-v1.webp");

export const photoAfterTimeline: GalleryImage = {
  src: afterTimeline,
  alt: "Ben and AJ holding hands on a city street with colorful traffic passing behind them",
  position: "52% center",
};

export const photoAfterEntourage: GalleryImage = {
  src: afterEntourage,
  alt: "AJ and Ben seated together outside a shop, smiling at each other",
  position: "43% center",
};

export const photoAfterGifts: GalleryImage = {
  src: afterGifts,
  alt: "Ben and AJ seated together outside a brightly lit restaurant at night",
  position: "center",
};

export const photoAfterOtherDetails: GalleryImage = {
  src: afterOtherDetails,
  alt: "Ben and AJ walking hand in hand beneath red lanterns on a city street at night",
  position: "52% center",
};
