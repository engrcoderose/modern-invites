"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState("visible");
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ref.current.getBoundingClientRect().top < window.innerHeight) return;
    setState("waiting");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setState("visible"); observer.disconnect(); }
    }, { threshold: .08 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`jz-reveal ${className}`} data-state={state} style={{ transitionDelay: `${Math.min(delay, 180)}ms` }} onFocusCapture={() => setState("visible")}>{children}</div>;
}
