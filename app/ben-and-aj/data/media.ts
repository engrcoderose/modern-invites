import { r2Photo } from "./r2-photos";

const rsvp = r2Photo("section-backgrounds/ab-prenup-61-v1.webp");
const venue = r2Photo("section-backgrounds/ab-prenup-23-v1.webp");
const video = r2Photo("section-backgrounds/ab-prenup-12-v1.webp");
const videoBackground = r2Photo("section-backgrounds/ab-prenup-21-desktop-v1.webp");
const videoBackgroundMobile = r2Photo("section-backgrounds/ab-prenup-21-mobile-v1.webp");

export const photos = {
  video: { src: video, alt: "Ben and AJ seated together in black formalwear beside the studio windows", position: "center 40%" },
  videoBackground: { src: videoBackground, mobileSrc: videoBackgroundMobile, position: "center" },
  rsvp: { src: rsvp, alt: "Ben and AJ embracing and looking at each other beside the studio windows", position: "center" },
  venue: { src: venue, alt: "Ben and AJ seated together in a sunlit studio", position: "85% center" },
};
export { timelineIllustrations } from "./artwork";
