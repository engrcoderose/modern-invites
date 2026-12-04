import church from "../assets/venues/ina-ng-laging-saklolo-watercolor-v1.webp";
import reception from "../assets/venues/four-hills-reception-watercolor-v1.webp";
import { wedding } from "./wedding";

export const venueIllustrations = {
  ceremony: { src: church, alt: `Watercolor illustration of ${wedding.ceremony}, Tagaytay` },
  reception: { src: reception, alt: `Watercolor illustration of ${wedding.reception}` },
};
