import Image from "next/image";
import PhotoMotion from "./motion/PhotoMotion";
import type { GalleryImage } from "../types";

export default function PhotoBreak({ photo, fitOnMobile = false }: { photo: GalleryImage; fitOnMobile?: boolean }) {
  return (
    <section aria-label="A moment together" className={`relative overflow-hidden bg-[rgb(var(--ba-ink))] ${fitOnMobile ? "aspect-[3/2] sm:aspect-auto sm:h-svh" : "h-svh"}`}>
      <PhotoMotion className="h-full">
        <Image src={photo.src} alt={photo.alt} fill quality={85} sizes={`${fitOnMobile ? "(max-width:639px) 100vw, " : ""}max(100vw, calc(100svh * ${photo.src.width / photo.src.height}))`} className="ba-photograph object-cover" style={{ objectPosition: photo.position }} />
      </PhotoMotion>
    </section>
  );
}
