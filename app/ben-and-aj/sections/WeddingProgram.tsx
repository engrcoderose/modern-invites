"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { wedding } from "../data/wedding";
import type { TimelineEvent } from "../types";
import Reveal from "../components/Reveal";
import StationeryFrame from "../components/StationeryFrame";
import { BrownLineFlower } from "../data/artwork";
import ProgramIcon from "../components/ProgramIcon";
import AmbientArtwork from "../components/motion/AmbientArtwork";

// The SVG and HTML rows share this coordinate system so the point remains on
// the curve at every screen size. CSS scales each 100-unit event row together.
const geometry = { width: 320, row: 100, tail: 64, left: 140, right: 180, startY: 15 };

function makeCurve(count: number) {
  const stations = Array.from({ length: count }, (_, index) => ({
    x: index % 2 === 0 ? geometry.left : geometry.right,
    y: (index + .5) * geometry.row,
  }));
  let path = `M160 ${geometry.startY} C140 25 140 35 ${stations[0].x} ${stations[0].y}`;
  for (let index = 1; index < stations.length; index++) {
    const from = stations[index - 1];
    const to = stations[index];
    path += ` C${from.x} ${from.y + 40} ${to.x} ${to.y - 40} ${to.x} ${to.y}`;
  }
  const endY = count * geometry.row + 45;
  const last = stations[stations.length - 1];
  path += ` C${last.x} ${last.y + 30} 146 ${endY - 34} 160 ${endY}`;
  return { path, stations, endY, height: count * geometry.row + geometry.tail };
}

export default function WeddingProgram({ events }: { events: TimelineEvent[] }) {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const length = useRef(0);
  const reducedMotion = useReducedMotion();
  const curve = useMemo(() => events.length ? makeCurve(events.length) : null, [events.length]);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const point = useTransform(progress, value =>
    line.current?.getPointAtLength(value * length.current) ?? { x: 160, y: geometry.startY });
  const pointX = useTransform(point, value => value.x);
  const pointY = useTransform(point, value => value.y);

  useLayoutEffect(() => {
    length.current = line.current?.getTotalLength() ?? 0;
  }, [curve]);

  if (!curve) return null;
  return (
    <section id="program" aria-labelledby="wedding-timeline-title"
      className="ba-stationery relative isolate overflow-hidden bg-[#636B2F] px-5 py-20 text-[rgb(var(--ba-ink))] sm:px-8 sm:py-28">
      <div className="ba-program-card ba-stationery ba-ivory-paper relative isolate mx-auto max-w-4xl rounded-[2px] px-5 py-12 shadow-[0_24px_70px_-40px_#57361c55] sm:px-14 sm:py-16">
        <StationeryFrame />
        <Reveal className="relative text-center" y={20}>
          <AmbientArtwork className="mx-auto mb-6 w-44 sm:w-56"><Image src={BrownLineFlower} alt="" data-original-colors sizes="(max-width:639px) 176px,224px" className="h-auto w-full" /></AmbientArtwork>
          <h2 id="wedding-timeline-title" className="font-instrumentSerif text-4xl leading-[1.1] sm:text-6xl">Wedding <em className="font-meaCulpa font-normal text-[rgb(var(--ba-accent-dark))]">timeline</em></h2>
          <p className="mt-4 text-xs uppercase tracking-[.2em] text-[rgb(var(--ba-muted))]">{wedding.dateDisplay}</p>
          <p className="mt-3 text-sm leading-5 text-[rgb(var(--ba-muted))]">{wedding.entrance} Entrance | {wedding.ceremonyTime} Ceremony</p>
        </Reveal>
      <div ref={track} className="relative mx-auto mt-10 w-full max-w-[23rem] pb-[calc(var(--ba-program-step)*.64)] [--ba-program-step:128px] sm:mt-12 sm:max-w-[30rem] sm:[--ba-program-step:144px]">
        <svg aria-hidden="true" viewBox={`0 0 ${geometry.width} ${curve.height}`} preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-[rgb(var(--ba-accent-dark))]" fill="none">
          <path ref={line} data-program-curve d={curve.path} stroke="currentColor" strokeOpacity={reducedMotion ? 1 : 0.2} strokeWidth="1.65" strokeLinecap="round" />
          {!reducedMotion && <motion.path data-program-drawn d={curve.path} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" style={{ pathLength: progress }} />}
          <path d={`M143 ${curve.endY - 17} Q154 ${curve.endY - 5} 160 ${curve.endY} Q166 ${curve.endY - 5} 171 ${curve.endY - 22}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {curve.stations.map((station, index) => <circle key={index} cx={station.x} cy={station.y} r="4.7" fill="currentColor" />)}
          {!reducedMotion && <motion.circle data-program-moving-point cx={pointX} cy={pointY} r="6.8" fill="currentColor" stroke="rgb(var(--ba-paper))" strokeWidth="2" />}
        </svg>
        <ol className="relative m-0 list-none p-0">
          {events.map((event, index) => (
            <li key={`${event.time}-${event.title}`} className="relative h-[var(--ba-program-step)]">
              <Reveal y={12} className="relative flex h-full items-center">
                <div className={`w-[38%] text-center ${index % 2 === 0 ? "mr-auto pr-2" : "ml-auto pl-2"}`}>
                  <time className="whitespace-nowrap font-instrumentSerif text-3xl leading-none text-[rgb(var(--ba-accent-dark))] sm:text-4xl">{event.time}</time>
                  <h3 className="mx-auto mt-2 max-w-[12ch] text-balance font-instrumentSerif text-xl font-normal leading-tight sm:text-2xl">{event.title}</h3>
                </div>
                <div aria-hidden="true" className={`pointer-events-none absolute top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 text-[rgb(var(--ba-accent-dark))] sm:h-14 sm:w-14 ${index % 2 === 0 ? "left-[62%]" : "left-[38%]"}`}>
                  <ProgramIcon name={event.icon} />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </section>
  );
}

