"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ScrollReveal from "../components/ScrollReveal";
import { galleryPhotos } from "../data/photos";
import styles from "../styles/invitation.module.css";

export default function PhotoGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = selected === null ? null : galleryPhotos[selected];

  useEffect(() => {
    if (selected === null) return;
    const viewer = dialog.current;
    if (!viewer?.open) viewer?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, [selected]);

  function navigate(direction: number) {
    setSelected(current => current === null ? null : (current + direction + galleryPhotos.length) % galleryPhotos.length);
  }

  return <section id="gallery" aria-labelledby="ash-gallery-title" className="scroll-mt-6 px-6 py-16 sm:py-24">
    <ScrollReveal className="mx-auto mb-10 max-w-xl text-center">
      <h2 id="ash-gallery-title" className={`${styles.serif} text-4xl sm:text-5xl`}>Little moments, endless love</h2>
      <p className="mt-5 leading-7">A little glimpse of Ash Reyden’s world.</p>
      <p className="mt-2 text-sm">Tap a photo to view it larger.</p>
    </ScrollReveal>
    <div className="mx-auto max-w-5xl columns-2 gap-4 lg:columns-3 lg:gap-6">
      {galleryPhotos.map((item, index) => <ScrollReveal key={item.id} amount={0.06} delay={(index % 3) * 0.12} className="mb-4 break-inside-avoid lg:mb-6"><button type="button" aria-label={`View photo ${index + 1}: ${item.alt}`} onClick={() => setSelected(index)} className={`${styles.galleryPhoto} group relative block w-full overflow-hidden rounded-lg bg-[#edf4fb]`}>
        <Image src={item.src} alt={item.alt} sizes="(min-width: 1072px) 325px, (min-width: 1024px) calc((100vw - 96px) / 3), calc((100vw - 64px) / 2)" className="h-auto w-full" />
      </button></ScrollReveal>)}
    </div>
    <dialog ref={dialog} aria-label="Ash Reyden’s photo gallery" className={`${styles.galleryDialog} fixed inset-0 m-auto h-[90svh] max-h-none w-[94vw] max-w-5xl overflow-hidden rounded-xl border-0 p-4 sm:p-6`}
      onClose={() => setSelected(null)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); navigate(e.key === "ArrowLeft" ? -1 : 1); }
      }}>
      <div className="flex h-full flex-col gap-3">
        <div className="flex shrink-0 items-center justify-between gap-4">
          <p className={`${styles.serif} text-lg`}>Ash Reyden’s little moments</p>
          <button autoFocus type="button" aria-label="Close photo viewer" onClick={() => dialog.current?.close()} className="flex size-11 shrink-0 items-center justify-center rounded-full"><X size={24} aria-hidden="true" /></button>
        </div>
        <div className="relative min-h-0 flex-1">
          {photo && <Image key={photo.id} src={photo.src} alt={photo.alt} fill sizes={`min(calc(94vw - 48px), 976px, ${photo.src.width / photo.src.height * 75}svh)`} className="object-contain" />}
        </div>
        <div className="flex shrink-0 items-center justify-between gap-4">
          <button type="button" aria-label="Previous photo" onClick={() => navigate(-1)} className={`${styles.secondaryButton} flex size-11 items-center justify-center`}><ChevronLeft size={22} aria-hidden="true" /></button>
          <p role="status" className="text-center text-sm">{selected === null ? "" : `${selected + 1} / ${galleryPhotos.length}`}</p>
          <button type="button" aria-label="Next photo" onClick={() => navigate(1)} className={`${styles.secondaryButton} flex size-11 items-center justify-center`}><ChevronRight size={22} aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  </section>;
}
