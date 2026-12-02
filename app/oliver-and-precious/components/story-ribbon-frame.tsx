import type { ReactNode } from "react";

function wavePath(x1: number, y1: number, x2: number, y2: number, segments: number) {
  const dx = (x2 - x1) / segments;
  const dy = (y2 - y1) / segments;
  const length = Math.hypot(dx, dy);
  let path = `M${x1} ${y1}`;
  for (let index = 0; index < segments; index++) {
    const amplitude = index % 2 ? -11 : 11;
    const cx = x1 + dx * (index + 0.5) - dy / length * amplitude;
    const cy = y1 + dy * (index + 0.5) + dx / length * amplitude;
    path += ` Q${cx} ${cy} ${x1 + dx * (index + 1)} ${y1 + dy * (index + 1)}`;
  }
  return path;
}

function RibbonBow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M31 31C8 4 1 25 31 31C49 0 66 13 31 31M31 31C23 42 22 51 19 60M31 31C41 39 49 43 59 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StoryRibbonFrame({ children }: { children: ReactNode }) {
  return (
    <div className="op-story-ribbon relative w-full px-8 pb-10 pt-12 sm:px-14 sm:pb-12 sm:pt-14">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 800" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {[wavePath(52, 22, 548, 22, 14), wavePath(578, 62, 578, 738, 26), wavePath(548, 778, 52, 778, 14), wavePath(22, 738, 22, 62, 26)].map((path, index) => (
          <path key={index} d={path} stroke="currentColor" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <RibbonBow className="pointer-events-none absolute -left-2 -top-3 size-14 -rotate-12 sm:size-16" />
      <RibbonBow className="pointer-events-none absolute -right-2 -top-3 size-14 rotate-[75deg] sm:size-16" />
      <RibbonBow className="pointer-events-none absolute -bottom-3 -left-2 size-14 -rotate-[105deg] sm:size-16" />
      <RibbonBow className="pointer-events-none absolute -bottom-3 -right-2 size-14 rotate-180 sm:size-16" />
      {children}
    </div>
  );
}
