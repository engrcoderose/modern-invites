import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";

const photo160 = r2Photo("final-gallery/ab_prenup-160-v1.webp");
const photo163 = r2Photo("final-gallery/ab_prenup-163-v1.webp");
const photo166 = r2Photo("final-gallery/ab_prenup-166-v1.webp");
const photo191 = r2Photo("final-gallery/ab_prenup-191-v1.webp");
const photo193 = r2Photo("final-gallery/ab_prenup-193-v1.webp");
const photo197 = r2Photo("final-gallery/ab_prenup-197-v1.webp");
const photo200 = r2Photo("final-gallery/ab_prenup-200-v1.webp");
const photo202 = r2Photo("final-gallery/ab_prenup-202-v1.webp");
const photo203 = r2Photo("final-gallery/ab_prenup-203-v1.webp");
const photo212 = r2Photo("final-gallery/ab_prenup-212-v1.webp");
const photo232 = r2Photo("final-gallery/ab_prenup-232-v1.webp");
const photo265 = r2Photo("final-gallery/ab_prenup-265-v1.webp");
const photo267 = r2Photo("final-gallery/ab_prenup-267-v1.webp");
const photo285 = r2Photo("final-gallery/ab_prenup-285-v1.webp");
const photo294 = r2Photo("final-gallery/ab_prenup-294-v1.webp");
const photo298 = r2Photo("final-gallery/ab_prenup-298-v1.webp");
const photo318 = r2Photo("final-gallery/ab_prenup-318-v1.webp");
const engagement1590 = r2Photo("final-gallery/john-dimain-1590-v1.webp");
const engagement1596 = r2Photo("final-gallery/john-dimain-1596-v1.webp");
const engagement1598 = r2Photo("final-gallery/john-dimain-1598-v1.webp");
const train4774 = r2Photo("final-gallery/p1694774-v1.webp");
const train4857 = r2Photo("final-gallery/p1694857-v1.webp");
const restaurant5213 = r2Photo("final-gallery/p1705213-v1.webp");
const market5762 = r2Photo("final-gallery/p1705762-v1.webp");
const portrait6030 = r2Photo("final-gallery/p1706030-v1.webp");
const restaurant6137 = r2Photo("final-gallery/p1706137-v1.webp");

// Portrait compositions lead the two taller mosaic tiles.
export const galleryBreakPhotos: GalleryImage[] = [
  { src: photo193, alt: "Ben and AJ on the staircase, photographed from above", position: "center 35%" },
  { src: photo202, alt: "Ben embracing AJ on a curved staircase", position: "center 30%" },
  { src: photo160, alt: "AJ looking back toward Ben beside tall staircase windows", position: "center 40%" },
  { src: photo163, alt: "AJ and Ben standing beside an ornate staircase railing", position: "center 40%" },
  { src: photo166, alt: "Ben and AJ together through a patterned staircase railing", position: "center 40%" },
  { src: photo191, alt: "Ben and AJ on the sweeping stairs of a sunlit building", position: "center 45%" },
  { src: photo197, alt: "Ben and AJ standing together beneath a curved staircase", position: "center 70%" },
  { src: photo200, alt: "Ben and AJ sharing a quiet moment in warm window light", position: "center 65%" },
  { src: photo203, alt: "An overhead portrait of Ben embracing AJ on the stairs", position: "center 40%" },
  { src: photo212, alt: "Ben and AJ framed by the center of a blue stairwell", position: "center" },
  { src: photo232, alt: "Ben and AJ holding hands beneath an illuminated bridge" },
  { src: photo265, alt: "Ben and AJ beside a night bridge with passing traffic" },
  { src: photo267, alt: "Ben and AJ together on a sweeping illuminated bridge" },
  { src: photo285, alt: "Ben and AJ holding hands beneath the arches of a night bridge" },
  { src: photo294, alt: "AJ looking back at Ben beside a bridge railing at night" },
  { src: photo298, alt: "A close portrait of Ben and AJ looking at each other at night" },
  { src: photo318, alt: "Ben and AJ standing together beside the water at night" },
  { src: engagement1590, alt: "AJ’s engagement ring and bouquet as she stands beside Ben" },
  { src: engagement1596, alt: "Ben and AJ sharing a kiss beneath a warm evening light" },
  { src: engagement1598, alt: "Ben and AJ leaning close together in golden evening light" },
  { src: train4774, alt: "Ben and AJ looking at each other through colorful train windows" },
  { src: train4857, alt: "Ben and AJ holding hands while balancing beside a train" },
  { src: restaurant5213, alt: "AJ sharing noodles with Ben at a restaurant table" },
  { src: market5762, alt: "Ben and AJ sharing a fruit skewer on a lively night-market street" },
  { src: portrait6030, alt: "A black-and-white portrait of Ben and AJ facing each other" },
  { src: restaurant6137, alt: "Ben and AJ smiling across a restaurant table with drinks" },
];
