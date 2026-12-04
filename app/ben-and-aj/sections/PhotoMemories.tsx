import { photoMemoriesSlides } from "../data/photo-memories-media";
import PhotoCrossfade from "../components/PhotoCrossfade";

export default function PhotoMemories() {
  return (
    <section id="photo-slideshow" aria-label="Photo memories" className="relative isolate flex h-[max(440px,calc(92vw*2/3+10.5rem))] items-center justify-center overflow-hidden bg-[rgb(var(--ba-olive-deep))] sm:h-[clamp(520px,60vw,960px)]">
      <PhotoCrossfade photos={photoMemoriesSlides} label="Ben and AJ photo memories" framed contained sizes="(max-width:639px) 92vw, (max-width:1023px) 80vw, min(68vw,1200px)" />
    </section>
  );
}
