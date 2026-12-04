import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";

const trainPoint = r2Photo("after-faq/p1694672-desktop-v1.webp");
const trainPointMobile = r2Photo("after-faq/p1694672-mobile-v1.webp");
const trainWalk = r2Photo("after-faq/p1694854-desktop-v1.webp");
const trainWalkMobile = r2Photo("after-faq/p1694854-mobile-v1.webp");
const fruit = r2Photo("after-faq/p1705769-desktop-v1.webp");
const fruitMobile = r2Photo("after-faq/p1705769-mobile-v1.webp");
const trainDoor = r2Photo("after-faq/p1694765-desktop-v1.webp");
const trainDoorMobile = r2Photo("after-faq/p1694765-mobile-v1.webp");
const noodles = r2Photo("after-faq/p1705199-desktop-v1.webp");
const noodlesMobile = r2Photo("after-faq/p1705199-mobile-v2.webp");
const trainRest = r2Photo("after-faq/p1694669-desktop-v1.webp");
const trainRestMobile = r2Photo("after-faq/p1694669-mobile-v1.webp");
const nightMarket = r2Photo("after-faq/p1705764-desktop-v1.webp");
const nightMarketMobile = r2Photo("after-faq/p1705764-mobile-v1.webp");

export const afterFaqSlides: GalleryImage[] = [
  { src: trainPoint, mobileSrc: trainPointMobile, alt: "AJ pointing out the train window while seated beside Ben", position: "center 60%", mobilePosition: "55% center" },
  { src: trainWalk, mobileSrc: trainWalkMobile, alt: "Ben and AJ holding hands beside a colorful train", position: "center 45%", mobilePosition: "50% center" },
  { src: fruit, mobileSrc: fruitMobile, alt: "AJ enjoying a candied fruit skewer with Ben", position: "center 40%", mobilePosition: "52% center" },
  { src: trainDoor, mobileSrc: trainDoorMobile, alt: "Ben and AJ smiling together in a train doorway", position: "center 25%", mobilePosition: "50% center" },
  { src: noodles, mobileSrc: noodlesMobile, alt: "AJ sharing noodles with Ben at a restaurant", position: "center 45%", mobilePosition: "50% center" },
  { src: trainRest, mobileSrc: trainRestMobile, alt: "AJ resting her head on Ben’s shoulder during a train ride", position: "center 60%", mobilePosition: "65% center" },
  { src: nightMarket, mobileSrc: nightMarketMobile, alt: "Ben and AJ sharing a fruit skewer at a busy night market", position: "center bottom", mobilePosition: "50% center" },
];

export const portraitAfterFaqSlides: GalleryImage[] = afterFaqSlides.map(photo => ({
  ...photo,
  src: photo.mobileSrc ?? photo.src,
  position: photo.mobilePosition,
}));
