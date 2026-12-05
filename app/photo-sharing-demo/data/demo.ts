import couple from "../assets/gallery-one-couple.jpg";
import bride from "../assets/gallery-one-bride.jpg";
import groom from "../assets/gallery-one-groom.jpg";
import celebration from "../assets/gallery-one-laughing-couple.jpg";
import type { DemoAlbum, DemoMedia } from "../types";

export const DEMO_EVENT = { names: "Alex & Sam", date: "June 12, 2027", subtitle: "Wedding memories" };
export const DEMO_ALBUMS: DemoAlbum[] = [{ id: "ceremony", name: "Ceremony" }, { id: "reception", name: "Reception" }];
export const DEMO_PHOTOS: DemoMedia[] = [
  { id: "sample-1", name: "A moment together", kind: "photo", contributor: "Sample guest", contributorId: "sample-a", albumId: "ceremony", image: couple, bytes: 119774 },
  { id: "sample-2", name: "Wedding morning", kind: "photo", contributor: "Sample guest", contributorId: "sample-b", albumId: "ceremony", image: bride, bytes: 102201 },
  { id: "sample-3", name: "Ready for the celebration", kind: "photo", contributor: "Sample guest", contributorId: "sample-a", albumId: "reception", image: groom, bytes: 62602 },
  { id: "sample-4", name: "A little laughter", kind: "photo", contributor: "Sample guest", contributorId: "sample-c", albumId: "reception", image: celebration, bytes: 104743 },
];
