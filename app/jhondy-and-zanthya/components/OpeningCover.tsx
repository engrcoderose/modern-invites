"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { wedding } from "../data/wedding";
import GardenScene from "./GardenScene";
import LaceCard from "./LaceCard";

export default function OpeningCover({ onOpened }: { onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const reducedMotion = useReducedMotion();
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => { button.current?.focus({ preventScroll: true }); }, []);
  return <div className="jz-cover fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-label="Your wedding invitation"><GardenScene priority />
    <div className="jz-cover-content relative flex min-h-svh flex-col items-center justify-center px-4 py-10 text-center" data-opening={opening} onTransitionEnd={(event) => {
      if (opening && event.target === event.currentTarget && event.propertyName === "opacity") onOpened();
    }}>
      <LaceCard priority><p className="jz-card-names">Jhondy <span>&amp;</span><span className="block sm:inline"> Zanthya Jarnielle</span></p><p className="mt-[3cqw] text-sm leading-6">{wedding.dateDisplay}<br />Tagum City, Philippines</p></LaceCard>
      <button ref={button} type="button" disabled={opening} className="jz-button mt-5 inline-flex min-h-12 items-center justify-center px-8 py-3 text-sm" onClick={() => { if (opening) return; if (reducedMotion) onOpened(); else setOpening(true); }}>{opening ? "Opening…" : "Open invitation"}</button>
      <p className="jz-on-garden mt-5 text-sm italic">A celebration with our favorite people.</p>
    </div>
  </div>;
}
