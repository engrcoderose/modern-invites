import type { StaticImageData } from "next/image";

export interface GalleryImage {
  src: StaticImageData;
  alt: string;
  position?: string;
  mobileSrc?: StaticImageData;
  mobilePosition?: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: "entrance" | "ceremony" | "cocktails" | "program" | "dinner" | "party";
}
