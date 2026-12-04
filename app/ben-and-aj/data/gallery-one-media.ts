import { r2Photo } from "./r2-photos";
import type { GalleryImage } from "../types";

const photo214 = r2Photo("gallery-one/ab-prenup-214-v1.webp");
const photo219 = r2Photo("gallery-one/ab-prenup-219-v1.webp");
const photo226 = r2Photo("gallery-one/ab-prenup-226-v1.webp");
const photo230 = r2Photo("gallery-one/ab-prenup-230-v1.webp");
const photo254 = r2Photo("gallery-one/ab-prenup-254-v1.webp");
const photo255 = r2Photo("gallery-one/ab-prenup-255-v1.webp");
const photo301 = r2Photo("gallery-one/ab-prenup-301-v1.webp");
const photo5674 = r2Photo("gallery-one/p1705674-v1.webp");

export const galleryOnePhotos: GalleryImage[] = [
  {src:photo214,alt:"Ben and AJ holding hands beneath warm amber light",position:"center"},
  {src:photo219,alt:"Ben and AJ together on a walkway beneath an illuminated bridge",position:"center"},
  {src:photo226,alt:"Ben and AJ walking beside the railing in front of an illuminated bridge",position:"center"},
  {src:photo230,alt:"Ben and AJ standing on a curved walkway below the bridge",position:"center"},
  {src:photo254,alt:"AJ touching Ben’s cheek beside the bridge at night",position:"center"},
  {src:photo255,alt:"Ben and AJ together beneath illuminated bridge cables",position:"center"},
  {src:photo301,alt:"A close portrait of Ben and AJ together at night",position:"center"},
  {src:photo5674,alt:"Ben and AJ posing beside colorful night-market signs",position:"center"},
];
