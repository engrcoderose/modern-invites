"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import OpeningCover from "./OpeningCover";
import Navigation from "./Navigation";
import Hero from "../sections/Hero";
import WelcomeLetter from "../sections/WelcomeLetter";
import ReplyInterlude from "../sections/ReplyInterlude";
import Venues from "../sections/Venues";
import Families from "../sections/Families";
import Attire from "../sections/Attire";
import Rsvp from "../sections/Rsvp";
import Closing from "../sections/Closing";
import { wedding } from "../data/wedding";
import paper from "../assets/artwork/ivory-paper-v1.webp";

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const main = useRef<HTMLElement>(null);
  const open = useCallback(() => setOpened(true), []);
  useEffect(() => {
    if (opened) { main.current?.focus({ preventScroll: true }); return; }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [opened]);
  return <div className="jz-invitation relative min-h-svh overflow-x-clip" data-opened={opened} style={{ "--jz-paper-texture": `url(${paper.src})` } as CSSProperties}>
    <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0"><defs><filter id="jz-white-lace" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  4 4 4 0 -11" /></filter></defs></svg>
    {!opened && <OpeningCover onOpened={open} />}
    <div inert={!opened} aria-hidden={!opened} style={{ visibility: opened ? "visible" : "hidden" }} className={`relative ${opened ? "jz-enter" : ""}`}>
      <a href="#invitation" className="jz-skip fixed left-4 top-4 z-40 px-5 py-3">Skip to invitation</a>
      <Navigation />
      <main ref={main} tabIndex={-1} className="outline-none">
        <Hero /><WelcomeLetter /><ReplyInterlude /><Families /><Venues /><Attire /><Rsvp /><Closing />
      </main>
    </div>
    <noscript><div className="jz-noscript fixed inset-0 z-[60] overflow-y-auto px-6 py-16 text-center"><h1>{wedding.title}</h1><p>{wedding.dateDisplay}, 2:00 PM</p><p>Inahan sa Kanunay’ng Panabang Parish, Tagum City.</p><p>Reception: Nenita Events Place.</p><p>Please enable JavaScript to open the full invitation.</p></div></noscript>
  </div>;
}
