import type { StaticImageData } from "next/image";

export type DemoAlbum = { id: string; name: string };
export type DemoMedia = {
  id: string;
  name: string;
  kind: "photo" | "video";
  contributor: string;
  contributorId: string;
  albumId: string | null;
  image?: StaticImageData;
  url?: string;
  bytes: number;
};
export type DemoSelection = {
  id: string;
  name: string;
  bytes: number;
  kind: DemoMedia["kind"];
  file?: File;
  image?: StaticImageData;
  status: "ready" | "adding" | "done" | "paused";
  progress: number;
};
