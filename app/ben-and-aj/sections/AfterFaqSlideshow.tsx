"use client";

import PhotoCrossfade from "../components/PhotoCrossfade";
import { afterFaqSlides, portraitAfterFaqSlides } from "../data/after-faq-media";
import usePortraitViewport from "../hooks/usePortraitViewport";

export default function AfterFaqSlideshow() {
  const portrait = usePortraitViewport();

  return (
    <section id="after-faq-slideshow" aria-label="More moments together"
      className="relative isolate h-svh overflow-hidden bg-[rgb(var(--ba-chocolate))]">
      <PhotoCrossfade key={portrait ? "portrait" : "landscape"}
        photos={portrait ? portraitAfterFaqSlides : afterFaqSlides}
        label="More photographs of Ben and AJ" slideDurationMs={3000} dotsOnly keyboardPlaybackControl
        sizes={portrait ? "max(100vw, calc(100svh * 0.6))" : "max(100vw, calc(100svh * 1.5))"} />
    </section>
  );
}
