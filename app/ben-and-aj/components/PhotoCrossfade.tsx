"use client";

import Image from "next/image";
import { useRef } from "react";
import { useInView } from "motion/react";
import SlideshowImage from "./SlideshowImage";
import SlideshowControls from "./SlideshowControls";
import usePhotoSlideshow from "../hooks/usePhotoSlideshow";
import { useInvitationMotion } from "./motion/InvitationMotion";
import type { GalleryImage } from "../types";

interface Props {
  photos: GalleryImage[];
  label: string;
  sizes: string;
  priority?: boolean;
  controls?: boolean;
  contained?: boolean;
  framed?: boolean;
  fullHeight?: boolean;
  mobileArtDirection?: boolean;
  compactControls?: boolean;
  dotsOnly?: boolean;
  slideDurationMs?: number;
  keyboardPlaybackControl?: boolean;
}

export default function PhotoCrossfade({ photos, label, sizes, priority = false, controls = true, contained = false, framed = false, fullHeight = false, mobileArtDirection = false, compactControls = false, dotsOnly = false, slideDurationMs, keyboardPlaybackControl = false }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame, { amount: 0.2 });
  const { active: invitationActive } = useInvitationMotion();
  const show = usePhotoSlideshow(photos.length, visible && invitationActive, slideDurationMs ?? 4000, !dotsOnly, slideDurationMs !== undefined);
  const imageSizes = (photo: GalleryImage) => fullHeight
    ? `(max-width: 767px) max(100vw, calc(max(100svh, 820px) * ${photo.src.width / photo.src.height})), max(100vw, calc(100svh * ${photo.src.width / photo.src.height}))`
    : sizes;

  return (
    <div ref={frame} role="region" aria-label={label} aria-roledescription="carousel" className="absolute inset-0"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          show.stepSlide(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      {show.mounted.map(index => (
        <div key={photos[index].src.src} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${photos.length}`}
          aria-hidden={index !== show.active} data-active={index === show.active}
          className="ba-crossfade-layer pointer-events-none absolute inset-0"
          style={{
            zIndex: index === show.active ? 1 : 0,
            opacity: index === show.active || index === show.previous ? 1 : 0,
            transitionDuration: show.reducedMotion || index !== show.active ? "0s" : "1s",
          }}
          onTransitionEnd={event => show.finishTransition(index, event)}>
          {framed && <>
            <Image src={photos[index].src} alt="" fill quality={85} sizes={imageSizes(photos[index])} className="scale-105 object-cover opacity-80 blur-sm" />
            <div className="absolute inset-0 bg-[rgb(var(--ba-olive-shadow))]/45" />
          </>}
          <div className={framed ? "absolute left-1/2 top-1/2 aspect-[3/2] w-[92vw] max-w-[1200px] -translate-x-1/2 -translate-y-1/2 bg-[rgb(var(--ba-sage))] shadow-[0_24px_65px_#00000050] sm:aspect-video sm:w-[80vw] lg:w-[68vw]" : "absolute inset-0"}>
          <SlideshowImage photo={photos[index]} sizes={imageSizes(photos[index])} priority={priority && index===0} eager={index!==0}
            contained={contained} mobileArtDirection={mobileArtDirection} onLoad={event=>void show.loadPhoto(index,event)} onError={()=>show.failPhoto(index)} />
          </div>
        </div>
      ))}
      {controls && <SlideshowControls count={photos.length} active={show.active} paused={show.paused} compactControls={compactControls} dotsOnly={dotsOnly} onSelect={show.selectSlide} onStep={show.stepSlide} onToggle={show.togglePlayback} />}
      {keyboardPlaybackControl && <button type="button" onClick={show.togglePlayback} aria-pressed={show.paused}
        className="sr-only focus:not-sr-only focus:absolute focus:right-5 focus:top-20 focus:z-30 focus:min-h-11 focus:rounded-full focus:bg-black/70 focus:px-4 focus:text-sm focus:text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white motion-reduce:hidden">
        {show.paused ? "Play full-screen slideshow" : "Pause full-screen slideshow"}
      </button>}
      {show.failed && <p role="status" className="absolute bottom-20 right-5 z-30 max-w-xs rounded bg-black/70 px-4 py-3 text-sm text-white">This photo couldn’t load. Select a photo to retry.</p>}
    </div>
  );
}
