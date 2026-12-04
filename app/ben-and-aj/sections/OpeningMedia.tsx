import Image, { getImageProps } from "next/image";
import { ArrowDown } from "lucide-react";
import { photos } from "../data/media";
import SectionPetals from "../components/SectionPetals";
import Reveal from "../components/Reveal";

export default function OpeningMedia() {
  const background = photos.videoBackground;
  const mobileSizes = `max(100vw, calc(100svh * ${background.mobileSrc.width / background.mobileSrc.height}))`;
  const mobile = getImageProps({ src: background.mobileSrc, alt: "", fill: true, quality: 85, sizes: mobileSizes }).props;
  return (
    <section id="invitation" aria-label="Our invitation" className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-[rgb(var(--ba-olive-deep))] px-3 pb-28 pt-24 sm:px-10 sm:pt-28">
      <picture className="pointer-events-none absolute inset-0 -z-20">
        <source media="(max-width:767px)" srcSet={mobile.srcSet} sizes={mobileSizes} />
        <Image src={background.src} alt="" fill priority quality={85}
          sizes={`max(100vw, calc(100svh * ${background.src.width / background.src.height}))`}
          className="ba-photograph object-cover" style={{ objectPosition: background.position }} />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgb(var(--ba-chocolate))]/60" />
      <SectionPetals variant="pink" />
      <Reveal fade={false} y={16} scale={0.98} className="ba-prenup-frame relative w-full max-w-[min(72rem,calc((100svh-14rem)*16/9))] rounded border border-[rgb(var(--ba-line))]/45 p-1 shadow-[0_24px_80px_#00000045] sm:rounded-xl sm:p-3">
        <figure className="relative aspect-video overflow-hidden bg-[rgb(var(--ba-olive-shadow))]">
          <Image src={photos.video.src} alt={photos.video.alt} fill priority quality={85}
            sizes="(max-width: 639px) calc(100vw - 32px), min(1152px, calc((100svh - 14rem) * 16 / 9))"
            className="ba-photograph object-cover" style={{ objectPosition: photos.video.position }} />
          <figcaption className="absolute inset-x-0 bottom-0 bg-black/50 px-4 py-3 text-center text-sm text-white">Pre-wedding film to follow</figcaption>
        </figure>
      </Reveal>
      <a href="#top" aria-label="Continue to the wedding invitation" className="absolute bottom-7 left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center gap-3 text-white">
        <span className="whitespace-nowrap text-xs uppercase tracking-[.3em]">Scroll down</span>
        <ArrowDown size={20} strokeWidth={1} aria-hidden="true" />
      </a>
    </section>
  );
}
