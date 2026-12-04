import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";

const photo010 = r2Photo("hero/prenup-010-desktop-v1.webp");
const photo018 = r2Photo("hero/prenup-018-desktop-v1.webp");
const mobile018 = r2Photo("hero/prenup-018-mobile-v1.webp");
const photo062 = r2Photo("hero/prenup-062-desktop-v1.webp");
const mobile062 = r2Photo("hero/prenup-062-mobile-v1.webp");
const photo067 = r2Photo("hero/prenup-067-desktop-v1.webp");
const mobile067 = r2Photo("hero/prenup-067-mobile-v1.webp");
const photo069 = r2Photo("hero/prenup-069-desktop-v1.webp");
const mobile069 = r2Photo("hero/prenup-069-mobile-v1.webp");
const photo073 = r2Photo("hero/prenup-073-desktop-v1.webp");
const photo090 = r2Photo("hero/prenup-090-desktop-v1.webp");
const photo094 = r2Photo("hero/prenup-094-desktop-v1.webp");
const photo123 = r2Photo("hero/prenup-123-desktop-v1.webp");
const photo136 = r2Photo("hero/prenup-136-desktop-v1.webp");
const portrait85 = r2Photo("hero/ab-prenup-85-desktop-v1.webp");
const portrait92 = r2Photo("hero/ab-prenup-92-desktop-v1.webp");
const portrait101 = r2Photo("hero/ab-prenup-101-desktop-v1.webp");
const portrait125 = r2Photo("hero/ab-prenup-125-desktop-v1.webp");
const mobile85 = r2Photo("hero/ab-prenup-85-mobile-v1.webp");

// Portrait screens use compositions that keep both people in full-screen crops.
export const heroSlides: GalleryImage[] = [
  {src:photo018,mobileSrc:mobile018,alt:"AJ seated on a bench with Ben beside her",position:"64% center",mobilePosition:"38% top"},
  {src:photo010,alt:"Ben and AJ seated together in black formalwear",position:"44% center"},
  {src:photo062,mobileSrc:mobile062,alt:"Ben and AJ holding each other by the studio windows",position:"60% center",mobilePosition:"46% top"},
  {src:photo067,mobileSrc:mobile067,alt:"Ben and AJ embracing in an arched mirror",position:"65% center",mobilePosition:"8% top"},
  {src:photo069,mobileSrc:mobile069,alt:"Ben and AJ together in the mirror's reflection",position:"60% center",mobilePosition:"25% top"},
  {src:photo073,alt:"Ben and AJ standing side by side in the sunlit studio",position:"54% center"},
  {src:photo090,alt:"AJ in the foreground with Ben standing behind her",position:"50% center"},
  {src:photo094,alt:"Ben and AJ holding hands by a tall window",position:"58% center"},
  {src:photo123,alt:"A close portrait of Ben and AJ together",position:"50% center"},
  {src:photo136,alt:"Ben seated beside AJ standing near the studio window",position:"48% center"},
  {src:portrait85,mobileSrc:mobile85,alt:"AJ resting her head on Ben’s shoulder",position:"center 55%",mobilePosition:"60% top"},
  {src:portrait92,mobileSrc:portrait92,alt:"AJ by the window with Ben standing behind her",position:"center 20%",mobilePosition:"50% top"},
  {src:portrait101,mobileSrc:portrait101,alt:"AJ and Ben posing together in black formal attire",position:"center 20%",mobilePosition:"50% top"},
  {src:portrait125,mobileSrc:portrait125,alt:"A close portrait of AJ and Ben looking at each other",position:"center 20%",mobilePosition:"60% top"},
];

const portraitSafeSources = new Set([
  photo018.src, photo062.src, photo067.src, photo069.src,
  portrait85.src, portrait92.src, portrait101.src, portrait125.src,
]);
export const mobileHeroSlides = heroSlides.filter(photo => portraitSafeSources.has(photo.src.src));
export const desktopHeroSlides = heroSlides.filter(photo => !portraitSafeSources.has(photo.src.src));
