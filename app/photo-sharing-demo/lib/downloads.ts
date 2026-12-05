import type { DemoMedia } from "../types";

export function demoDownloadName(item: DemoMedia) {
  const name = item.name.replace(/[<>:"/\\|?*\x00-\x1f]/g, "-").replace(/[. ]+$/, "").trim();
  const fallback = item.kind === "video" ? "memory.mp4" : "memory.jpg";
  if (!name) return fallback;
  if (/\.(jpe?g|png|webp|heic|heif|mp4|m4v|mov|webm)$/i.test(name)) return name;
  const extension = item.image?.src.match(/\.([a-z0-9]+)(?:\?|$)/i)?.[1];
  return `${name}.${extension || fallback.split(".").pop()}`;
}
