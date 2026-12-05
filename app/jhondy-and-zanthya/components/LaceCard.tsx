import Image from "next/image";
import type { ReactNode } from "react";
import lace from "../assets/artwork/client-floral-lace-source-v1.webp";

export default function LaceCard({ children, priority = false }: { children: ReactNode; priority?: boolean }) {
  return <div className="jz-lace-card relative mx-auto w-full"><div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><Image src={lace} alt="" priority={priority} unoptimized sizes="(max-width: 767px) calc(100vw - 32px), 720px" className="jz-lace-source absolute left-0 top-0 h-auto w-full" /></div><div className="jz-lace-copy absolute flex flex-col items-center justify-center text-center">{children}</div></div>;
}
