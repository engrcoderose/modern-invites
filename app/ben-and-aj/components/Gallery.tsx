"use client";

import { useEffect, useRef, useState } from "react";
import GalleryPhoto from "./GalleryPhoto";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { galleryOnePhotos } from "../data/gallery-one-media";
import type { GalleryImage } from "../types";
import Reveal from "./Reveal";

const photos: GalleryImage[] = galleryOnePhotos;

export default function Gallery() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const reducedMotion = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const isPreviewOpen = selected !== null;

  useEffect(() => {
    if (!isPreviewOpen) return;
    dialog.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, [isPreviewOpen]);

  function close() {
    dialog.current?.close();
    setSelected(null);
    opener.current?.focus({ preventScroll: true });
  }

  function move(direction: number) {
    setActive(current => (current + direction + photos.length) % photos.length);
  }

  function movePreview(direction: number) {
    setSelected(current => current
      ? photos[(photos.indexOf(current) + direction + photos.length) % photos.length]
      : null);
  }

  return (
    <section id="gallery" aria-label="Our photo gallery" aria-roledescription="carousel"
      className="ba-stationery ba-chocolate-paper ba-dark-paper relative isolate overflow-hidden px-3 py-16 text-[rgb(var(--ba-ink))] sm:px-8 sm:py-24"
      onKeyDown={event => {
        if (selected) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          setActive(event.key === "Home" ? 0 : photos.length - 1);
        }
      }}>
      <h2 className="sr-only">Our photo gallery</h2>
      <Reveal y={40} scale={0.96} className="relative mx-auto max-w-6xl">
        <div className="relative touch-pan-y"
          onPointerDown={event => {
            swiped.current = false;
            if (event.pointerType !== "mouse") touchStart.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerCancel={() => { touchStart.current = null; }}
          onPointerUp={event => {
            if (!touchStart.current) return;
            const dx = event.clientX - touchStart.current.x;
            const dy = event.clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              swiped.current = true;
              move(dx < 0 ? 1 : -1);
            }
          }}
          onClickCapture={event => {
            if (swiped.current) {
              event.preventDefault();
              event.stopPropagation();
              swiped.current = false;
            }
          }}>
          <div className="ba-gallery-stage relative mx-auto aspect-[2/3] w-[clamp(210px,56vw,360px)]">
            {photos.map((photo, index) => {
              let offset = (index - active + photos.length) % photos.length;
              if (offset > photos.length / 2) offset -= photos.length;
              const distance = Math.abs(offset);
              if (distance > 3) return null;
              const isActive = distance === 0;
              const visible = distance < 3;
              return (
                <motion.button key={photo.alt} type="button"
                  aria-label={isActive ? `View photograph: ${photo.alt}` : `Show photograph ${index + 1}: ${photo.alt}`}
                  aria-hidden={!visible}
                  tabIndex={isActive ? 0 : -1}
                  initial={false}
                  animate={{
                    x: `${offset * 69}%`,
                    rotateY: offset === 0 ? 0 : offset < 0 ? 24 : -24,
                    scale: isActive ? 1 : distance === 1 ? 0.87 : 0.76,
                    opacity: isActive ? 1 : distance === 1 ? 0.72 : visible ? 0.42 : 0,
                  }}
                  transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ zIndex: 10 - distance, pointerEvents: visible ? "auto" : "none" }}
                  className={`ba-gallery-photo absolute inset-0 overflow-hidden border-[6px] border-[rgb(var(--ba-paper))] bg-[rgb(var(--ba-chocolate))] sm:border-[9px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--ba-ivory))] ${isActive ? "cursor-zoom-in" : "cursor-pointer"}`}
                  onClick={event => {
                    if (!isActive) { setActive(index); return; }
                    opener.current = event.currentTarget;
                    setSelected(photo);
                  }}>
                  <GalleryPhoto src={photo.src} alt={photo.alt} fill draggable={false}
                    loading={isActive ? "eager" : "lazy"}
                    sizes="(min-width:640px) clamp(192px,calc(56vw - 18px),342px),clamp(198px,calc(56vw - 12px),348px)"
                    style={{ objectPosition: photo.position }}
                    className={`pointer-events-none select-none ${typeof photo.src !== "string" && photo.src.width > photo.src.height ? "object-contain" : "object-contain sm:object-cover"}`} />
                </motion.button>
              );
            })}
          </div>
        </div>
        <button type="button" aria-label="Previous gallery photograph" onClick={() => move(-1)}
          className="absolute left-0 top-[calc(50%-22px)] z-20 grid h-11 w-11 place-items-center rounded-full border border-[rgb(var(--ba-paper))]/70 bg-[rgb(var(--ba-accent))]/95 text-[rgb(var(--ba-ivory))] shadow-lg transition hover:bg-[rgb(var(--ba-accent-dark))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--ba-ivory))] sm:left-3 sm:h-12 sm:w-12">
          <ChevronLeft aria-hidden="true" size={26} strokeWidth={1.5} />
        </button>
        <button type="button" aria-label="Next gallery photograph" onClick={() => move(1)}
          className="absolute right-0 top-[calc(50%-22px)] z-20 grid h-11 w-11 place-items-center rounded-full border border-[rgb(var(--ba-paper))]/70 bg-[rgb(var(--ba-accent))]/95 text-[rgb(var(--ba-ivory))] shadow-lg transition hover:bg-[rgb(var(--ba-accent-dark))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--ba-ivory))] sm:right-3 sm:h-12 sm:w-12">
          <ChevronRight aria-hidden="true" size={26} strokeWidth={1.5} />
        </button>
      </Reveal>
      <Reveal y={12} delay={0.2}>
        <div className="relative mx-auto mt-6 flex max-w-full flex-wrap justify-center gap-0.5" aria-label="Choose a gallery photograph">
          {photos.map((photo, index) => (
            <button key={photo.alt} type="button" onClick={() => setActive(index)}
              aria-label={`Go to photograph ${index + 1}`} aria-current={index === active ? "true" : undefined}
              className="group grid h-8 w-6 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[rgb(var(--ba-accent))]">
              <span aria-hidden="true" className={`rounded-full transition-all motion-reduce:transition-none ${index === active ? "h-2.5 w-2.5 bg-[rgb(var(--ba-ink))] shadow-[0_0_0_4px_#f5f2ee55]" : "h-1.5 w-1.5 bg-[rgb(var(--ba-ink))]/50 group-hover:bg-[rgb(var(--ba-ink))]"}`} />
            </button>
          ))}
        </div>
      </Reveal>
      <dialog ref={dialog} aria-label="Wedding photograph preview"
        onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            event.stopPropagation();
            movePreview(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="fixed inset-0 m-auto h-full max-h-none w-full max-w-none items-center justify-center overflow-hidden border-0 bg-transparent p-0 text-[rgb(var(--ba-ivory))] open:flex backdrop:bg-[rgb(var(--ba-olive-deep))]/90 backdrop:backdrop-blur">
        <button type="button" onClick={close} aria-label="Close photograph"
          className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/45 transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"><X aria-hidden="true" /></button>
        {selected && <GalleryPhoto src={selected.src} alt={selected.alt} loading="eager" width={selected.src.width} height={selected.src.height}
          sizes={`min(94vw, calc(88svh * ${selected.src.width / selected.src.height}))`}
          className="h-auto max-h-[88svh] w-auto max-w-[94vw] select-none object-contain" />}
        <button type="button" onClick={() => movePreview(-1)} aria-label="Previous preview photograph"
          className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/45 shadow-lg transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-6 sm:h-12 sm:w-12">
          <ChevronLeft aria-hidden="true" size={28} strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => movePreview(1)} aria-label="Next preview photograph"
          className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/45 shadow-lg transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:h-12 sm:w-12">
          <ChevronRight aria-hidden="true" size={28} strokeWidth={1.5} />
        </button>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{selected ? `Photograph ${photos.indexOf(selected) + 1} of ${photos.length}` : ""}</p>
      </dialog>
    </section>
  );
}
