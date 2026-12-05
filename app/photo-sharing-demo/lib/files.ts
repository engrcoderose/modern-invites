import type { DemoSelection } from "../types";

export const PHOTO_MAX_BYTES = 25 * 1024 * 1024;
export const VIDEO_MAX_BYTES = 500 * 1024 * 1024;
export const FILE_ACCEPT = ".jpg,.jpeg,.png,.webp,.heic,.heif,.mp4,.m4v,.mov,.webm";
const photos = new Set(["jpg", "jpeg", "png", "webp", "heic", "heif"]);
const videos = new Set(["mp4", "m4v", "mov", "webm"]);
const mimeTypes: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic", heif: "image/heif", mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm" };
export function demoMime(name: string) { return mimeTypes[name.split(".").pop()?.toLowerCase() ?? ""] || "application/octet-stream"; }

export function describeFile(file: File): DemoSelection {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const kind = videos.has(extension) ? "video" : photos.has(extension) ? "photo" : null;
  if (!kind) throw new Error("Choose a JPG, PNG, WebP, HEIC, HEIF, MP4, MOV or WebM file.");
  if (file.type && file.type !== demoMime(file.name) && file.type !== "application/octet-stream") throw new Error("The file type does not match its filename. Choose a photo or video.");
  const maximum = kind === "video" ? VIDEO_MAX_BYTES : PHOTO_MAX_BYTES;
  if (file.size <= 0 || file.size > maximum) throw new Error(kind === "video" ? "Videos must be 500 MB or smaller." : "Photos must be 25 MB or smaller.");
  return { id: crypto.randomUUID(), name: file.name, bytes: file.size, kind, file, status: "ready", progress: 0 };
}

export function waitForDemoStep(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const cancel = () => { clearTimeout(timer); reject(new DOMException("Paused", "AbortError")); };
    const timer = setTimeout(() => { signal.removeEventListener("abort", cancel); resolve(); }, 180);
    if (signal.aborted) { cancel(); return; }
    signal.addEventListener("abort", cancel, { once: true });
  });
}
