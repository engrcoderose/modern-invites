import proposal from "../assets/photos/story/proposal-sparklers-v1.webp";
import portrait from "../assets/photos/story/engagement-portrait-v1.webp";
import embrace from "../assets/photos/story/proposal-embrace-v1.webp";
import ring from "../assets/photos/story/engagement-ring-v1.webp";
import type { GalleryImage } from "../types";

export const storyImages = {
  main: { src: proposal, alt: "Ben and AJ during their sparkler-lit marriage proposal", position: "42% center" },
  detail: { src: ring, alt: "AJ showing her engagement ring as she looks up at Ben", position: "center 25%" },
  portrait: { src: portrait, alt: "Ben and AJ celebrating their engagement with a ring and bouquet", position: "center 20%" },
  backdrop: { src: embrace, alt: "Ben and AJ sharing a joyful embrace after the proposal", position: "center 65%" },
} satisfies Record<string, GalleryImage>;
