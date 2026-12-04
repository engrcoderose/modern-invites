import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";

const bridge221 = r2Photo("white-landscapes/ab-prenup-221-v1.webp");
const bridge229 = r2Photo("white-landscapes/ab-prenup-229-v1.webp");
const portrait237 = r2Photo("white-landscapes/ab-prenup-237-v1.webp");
const bridge262 = r2Photo("white-landscapes/ab-prenup-262-v1.webp");
const walk276 = r2Photo("white-landscapes/ab-prenup-276-v1.webp");
const bridge286 = r2Photo("white-landscapes/ab-prenup-286-v1.webp");
const portrait292 = r2Photo("white-landscapes/ab-prenup-292-v1.webp");
const walk302 = r2Photo("white-landscapes/ab-prenup-302-v1.webp");
const walk308 = r2Photo("white-landscapes/ab-prenup-308-v1.webp");
const bridge311 = r2Photo("white-landscapes/ab-prenup-311-v1.webp");

export const photoMemoriesSlides: GalleryImage[] = [
  { src: bridge221, alt: "Ben and AJ together on a walkway beneath an illuminated arch bridge", position: "center bottom" },
  { src: bridge229, alt: "Ben and AJ beside the river with the illuminated bridge behind them", position: "center bottom" },
  { src: portrait237, alt: "Ben kissing AJ’s forehead beside the river at night", position: "center" },
  { src: bridge262, alt: "Ben and AJ facing each other beneath the bridge cables", position: "center bottom" },
  { src: walk276, alt: "Ben and AJ walking together along the bridge at night", position: "center bottom" },
  { src: bridge286, alt: "Ben and AJ holding hands beside a golden bridge arch", position: "center bottom" },
  { src: portrait292, alt: "AJ and Ben looking back together on the bridge", position: "center" },
  { src: walk302, alt: "AJ and Ben holding hands as they run together across the bridge", position: "center" },
  { src: walk308, alt: "Ben and AJ walking beneath the bridge’s streetlights", position: "center bottom" },
  { src: bridge311, alt: "AJ and Ben standing together by the bridge railing at night", position: "center bottom" },
];
