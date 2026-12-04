"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { useInvitationMotion } from "./InvitationMotion";
import styles from "../../styles/atmosphere.module.css";

const leafPositions = [7, 73, 32, 91, 48, 18, 62, 85, 39, 55, 3, 79, 26, 96, 44, 67, 13, 59];
const maximumSparks = 48;
const trailInterval = 40;

/** Decorative effects start after the envelope handoff and never capture input. */
export default function ScrollAtmosphere() {
  const surface = useRef<HTMLDivElement>(null);
  const sparkLayer = useRef<HTMLDivElement>(null);
  const { active } = useInvitationMotion();
  const pageVisible = usePageVisibility();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || !pageVisible || reducedMotion) return;
    const scope = surface.current?.closest(".ben-aj-invitation");
    const layer = sparkLayer.current;
    if (!scope || !layer || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let lastTrail = 0;
    let lastPoint = { x: -100, y: -100 };

    const addSpark = (x: number, y: number, burst = false) => {
      if (layer.childElementCount >= maximumSparks) layer.firstElementChild?.remove();
      const spark = document.createElement("span");
      spark.className = styles.cursorSpark;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--spark-size", `${burst ? 7 + Math.random() * 6 : 5 + Math.random() * 5}px`);
      spark.style.setProperty("--spark-x", `${(Math.random() - 0.5) * (burst ? 90 : 28)}px`);
      spark.style.setProperty("--spark-y", `${burst ? (Math.random() - 0.5) * 80 : 15 + Math.random() * 25}px`);
      spark.addEventListener("animationend", () => spark.remove(), { once: true });
      layer.appendChild(spark);
    };
    const move = (event: Event) => {
      if (!(event instanceof PointerEvent) || event.pointerType === "touch") return;
      const now = performance.now();
      if (now - lastTrail < trailInterval || Math.hypot(event.clientX - lastPoint.x, event.clientY - lastPoint.y) < 8) return;
      lastTrail = now;
      lastPoint = { x: event.clientX, y: event.clientY };
      addSpark(event.clientX, event.clientY);
    };
    const burst = (event: Event) => {
      if (!(event instanceof PointerEvent) || event.pointerType === "touch") return;
      for (let index = 0; index < 7; index++) addSpark(event.clientX, event.clientY, true);
    };
    scope.addEventListener("pointermove", move, { passive: true });
    scope.addEventListener("pointerdown", burst, { passive: true });
    return () => {
      scope.removeEventListener("pointermove", move);
      scope.removeEventListener("pointerdown", burst);
      layer.replaceChildren();
    };
  }, [active, pageVisible, reducedMotion]);

  if (!active || reducedMotion) return null;
  return <div ref={surface} aria-hidden="true" data-atmosphere-running={pageVisible}
    className={`${styles.surface} pointer-events-none fixed inset-0 z-[70] overflow-hidden select-none`}>
    <div className="absolute inset-x-0 bottom-0 top-20 overflow-hidden">
      {leafPositions.map((left, index) => <span key={left} className={`${styles.leaf} ${index % 3 === 0 ? styles.roseLeaf : index % 3 === 1 ? styles.goldLeaf : styles.ivoryLeaf}`}
        style={{ left: `${left}%`, "--leaf-delay": `${-index * 1.7}s`, "--leaf-duration": `${18 + index % 6 * 2}s`, "--leaf-drift": `${index % 2 ? -60 : 65}px`, "--leaf-size": `${10 + index % 4 * 2}px` } as CSSProperties} />)}
    </div>
    <div ref={sparkLayer} className="absolute inset-0" />
  </div>;
}
