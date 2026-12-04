"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import GalleryPhoto from "../components/GalleryPhoto";
import { useInvitationMotion } from "../components/motion/InvitationMotion";
import { usePageVisibility } from "../hooks/usePageVisibility";
import { desktopPhotoStripPhotos, mobilePhotoStripPhotos } from "../data/photo-strip-media";
import usePortraitViewport from "../hooks/usePortraitViewport";
import styles from "../styles/photo-strips.module.css";

// Fill a wide viewport before duplicating the group for its seamless loop.
const minimumStripSlots = 8;
const hoverPlaybackRate = 0.25;

export default function MovingPhotoStrips() {
  const portrait = usePortraitViewport();
  const photoStripPhotos = portrait ? mobilePhotoStripPhotos : desktopPhotoStripPhotos;
  const stripPhotos = Array.from(
    { length: Math.ceil(minimumStripSlots / photoStripPhotos.length) },
    () => photoStripPhotos,
  ).flat();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const inView = useInView(section, { amount: 0.05 });
  const nearView = useInView(section, { once: true, margin: "200px" });
  const pageVisible = usePageVisibility();
  const { active } = useInvitationMotion();
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const running = active && inView && pageVisible && !paused && !reducedMotion;

  useEffect(() => {
    if (reducedMotion) return;
    const drift = track.current?.getAnimations()[0];
    if (!drift) return;
    // Adjust playback speed without changing the loop's current position.
    const speed = animate(drift.playbackRate, hovered ? hoverPlaybackRate : 1, {
      duration: 0.35,
      ease: "easeOut",
      onUpdate: rate => drift.updatePlaybackRate(rate),
    });
    return () => speed.stop();
  }, [hovered, portrait, reducedMotion]);

  return (
    <section ref={section} id="photo-strips" aria-labelledby="photo-strips-title"
      data-running={running} className={`${styles.section} ba-stationery ba-chocolate-paper ba-dark-paper relative isolate overflow-hidden py-8 sm:py-12`}>
      <h2 id="photo-strips-title" className="sr-only">Photo memories</h2>
      <button type="button" onClick={() => setPaused(current => !current)} aria-pressed={paused}
        className="sr-only focus:not-sr-only focus:absolute focus:right-5 focus:top-3 focus:z-20 focus:min-h-11 focus:rounded-full focus:border focus:border-[rgb(var(--ba-paper))] focus:bg-[rgb(var(--ba-chocolate))] focus:px-4 focus:text-sm focus:text-[rgb(var(--ba-paper))] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[rgb(var(--ba-paper))] motion-reduce:hidden">
        {paused ? "Play photo strip" : "Pause photo strip"}
      </button>
      <div role="region" aria-label="Photo strip" tabIndex={0}
        onPointerEnter={event => { if (event.pointerType === "mouse" || event.pointerType === "pen") setHovered(true); }}
        onPointerLeave={() => setHovered(false)} onPointerCancel={() => setHovered(false)}
        className={`${styles.viewport} overflow-x-auto [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[rgb(var(--ba-paper))]`}>
        <div ref={track} key={portrait ? "portrait" : "landscape"} className={`${styles.track} flex w-max`}>
          {[false, true].map(copy => (
            <div key={String(copy)} aria-hidden={copy || undefined} className={`${styles.group} flex min-w-[100vw] shrink-0 justify-around gap-4 pr-4 sm:gap-5 sm:pr-5`}>
              {stripPhotos.map((photo, index) => (
                <div key={`${photo.src.src}-${index}`} aria-hidden={index >= photoStripPhotos.length || undefined}
                  style={{ aspectRatio: `${photo.src.width} / ${photo.src.height}` }}
                  className={`${index >= photoStripPhotos.length ? "motion-reduce:hidden " : ""}ba-strip-hover relative h-[clamp(270px,33vw,450px)] shrink-0 overflow-hidden border-[5px] border-[rgb(var(--ba-paper))] bg-[rgb(var(--ba-paper))] shadow-md sm:border-[7px]`}>
                  {nearView && <GalleryPhoto src={photo.src} alt={copy || index >= photoStripPhotos.length ? "" : photo.alt} fill loading="lazy"
                    sizes={`calc(clamp(270px, 33vw, 450px) * ${photo.src.width / photo.src.height})`} className="object-contain" draggable={false} />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
