"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import goldSeal from "../assets/artwork/gold-for-you-seal-v1.png";
import bouquet from "../assets/artwork/brown-opening-bouquet-v1.webp";
import cosmos from "../assets/artwork/brown-opening-cosmos-v1.webp";
import paper from "../assets/artwork/olive-fiber-paper-v1.webp";
import { wedding } from "../data/wedding";
import { EnvelopeFlapLines, EnvelopeFoldLines, EnvelopeShapeDefinition } from "./EnvelopeArtwork";

// Preserve Edcel and Apreal's hinge timing and overlapping fade.
const timing = { flap: 2.8, fadeDelay: 2.25, fade: .55, seal: .35 };
const hingeEase = [.55, 0, .8, .5] as const;

export default function EnvelopeIntro({ onOpening, onOpened }: { onOpening: () => void; onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const clickLock = useRef(false);
  const reducedMotion = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const flapClipId = `ba-flap-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const overflow = document.body.style.overflow;
    const restoration = window.history.scrollRestoration;
    document.body.style.overflow = "hidden";
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    dialog.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      window.history.scrollRestoration = restoration;
    };
  }, []);

  function open() {
    if (clickLock.current) return;
    clickLock.current = true;
    dialog.current?.focus({ preventScroll: true });
    onOpening();
    setOpening(true);
  }

  return <motion.div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Ben and AJ's wedding invitation"
    onKeyDown={event => { if (event.key === "Tab") { event.preventDefault(); if (!opening) button.current?.focus(); } }}
    className="ba-envelope-table fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-9 outline-none sm:px-16"
    initial={false} animate={{ opacity: opening ? 0 : 1 }}
    transition={{ delay: opening && !reducedMotion ? timing.fadeDelay : 0, duration: reducedMotion ? .15 : timing.fade }}
    onAnimationComplete={() => { if (opening) onOpened(); }}>
    <div className="relative w-full max-w-[min(680px,60svh)] pb-16 [@media(max-height:500px)]:max-w-[65svh] [@media(max-height:500px)]:pb-10">
      <motion.div className="mb-6 text-center sm:mb-8 [@media(max-height:500px)]:mb-4"
        initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: reducedMotion ? 0 : .2 }}>
        <p className="font-sans text-[10px] uppercase tracking-[.15em] text-[rgb(var(--ba-muted))] sm:text-xs [@media(max-height:500px)]:text-[8px]">You have mail from</p>
        <h1 className="mt-2 whitespace-nowrap font-instrumentSerif text-[clamp(3.2rem,16vw,7rem)] font-normal leading-[1.1] tracking-[-.035em] text-[rgb(var(--ba-ink))] [@media(max-height:500px)]:text-[clamp(2rem,9svh,3rem)]">{wedding.title}</h1>
      </motion.div>
      <div className="relative">
        <div aria-hidden="true" className="ba-opening-flowers pointer-events-none absolute -left-[16%] -bottom-[24%] z-20 w-[44%] -rotate-12">
          <Image src={bouquet} alt="" priority sizes="(max-height:500px) 29vh, (max-width:639px) calc((100vw - 72px) * .44), min(300px,26.4vh)" className="h-auto w-full" />
        </div>
        <div aria-hidden="true" className="ba-opening-flowers pointer-events-none absolute -right-[15%] -bottom-[3%] z-0 w-[30%] rotate-12">
          <Image src={cosmos} alt="" priority sizes="(max-height:500px) 20vh, (max-width:639px) calc((100vw - 72px) * .30), min(204px,18vh)" className="h-auto w-full" />
        </div>
        <button ref={button} type="button" disabled={opening} onClick={open} aria-label="Open Ben and AJ's wedding invitation"
          style={{ "--ba-envelope-flap-clip": `url(#${flapClipId})`, "--ba-envelope-paper": `url(${paper.src})` } as CSSProperties}
          className="ba-envelope-scene group relative z-10 block aspect-[1.52] w-full rounded-[3px] text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[10px] focus-visible:outline-[rgb(var(--ba-ink))] disabled:cursor-default">
          <EnvelopeShapeDefinition id={flapClipId} />
          <div aria-hidden="true" className="ba-envelope-paper ba-envelope-back absolute inset-0 rounded-[3px]" />
          <div aria-hidden="true" className="ba-envelope-paper ba-envelope-left absolute inset-0 z-10" />
          <div aria-hidden="true" className="ba-envelope-paper ba-envelope-right absolute inset-0 z-10" />
          <div aria-hidden="true" className="ba-envelope-paper ba-envelope-bottom absolute inset-0 z-10" />
          <EnvelopeFoldLines />
          <motion.div aria-hidden="true" className="ba-envelope-pocket-shade pointer-events-none absolute inset-0 z-20"
            initial={false} animate={{ opacity: opening ? 1 : 0 }}
            transition={{ duration: reducedMotion ? 0 : timing.flap, ease: hingeEase }} />
          <motion.div aria-hidden="true" className="ba-envelope-lift-shadow pointer-events-none absolute inset-x-0 top-0 z-20 h-[64%] origin-top"
            initial={false} animate={{ opacity: opening ? [1, .65, 0] : 1, scaleY: opening ? [1, .65, .05] : 1 }}
            transition={{ duration: reducedMotion ? 0 : timing.flap, ease: hingeEase }}>
            <div className="ba-envelope-flap-shadow-shape absolute inset-0" />
          </motion.div>
          <motion.div aria-hidden="true" className="ba-envelope-flap pointer-events-none absolute inset-x-0 top-0 z-30 h-[64%] origin-top"
            initial={false} animate={{ rotateX: opening && !reducedMotion ? 170 : 0 }}
            transition={{ duration: reducedMotion ? 0 : timing.flap, ease: hingeEase }}>
            <div className="ba-envelope-flap-face ba-envelope-flap-rim absolute inset-0" />
            <div className="ba-envelope-flap-face ba-envelope-flap-front ba-envelope-paper absolute inset-0"><EnvelopeFlapLines /></div>
            <div className="ba-envelope-flap-face ba-envelope-flap-back ba-envelope-paper absolute inset-0" />
            <div className="ba-envelope-seal-position absolute left-1/2 top-[93.75%] z-40 aspect-square w-[18%] max-w-[123px]">
              <motion.div className="ba-envelope-seal relative aspect-square w-full"
                initial={false} animate={{ z: 3, y: opening ? 20 : 0, scale: opening ? .92 : 1, opacity: opening ? 0 : 1 }}
                transition={{ duration: reducedMotion ? 0 : timing.seal }}>
                <Image src={goldSeal} alt="" fill priority sizes="(max-height:500px) 12vh, (max-width:639px) calc((100vw - 72px) * .18), min(123px,10.8vh)" className="object-contain" />
              </motion.div>
            </div>
          </motion.div>
          <motion.span className="absolute inset-x-0 -bottom-12 block font-sans text-[10px] uppercase tracking-[.12em] text-[rgb(var(--ba-muted))] group-hover:text-[rgb(var(--ba-ink))] [@media(max-height:500px)]:-bottom-8 [@media(max-height:500px)]:text-[8px]"
            initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: reducedMotion ? 0 : .2 }}>Click to open…</motion.span>
        </button>
      </div>
    </div>
    <p role="status" className="sr-only">{opening ? "Opening Ben and AJ’s wedding invitation." : ""}</p>
  </motion.div>;
}

