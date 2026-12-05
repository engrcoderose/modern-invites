import Image from "next/image";
import garden from "../assets/photos/ivory-rose-garden-v1.webp";

export default function GardenScene({ priority = false, monochrome = false }: { priority?: boolean; monochrome?: boolean }) {
  return <div aria-hidden="true" className={`jz-garden-scene pointer-events-none absolute inset-0 overflow-hidden ${monochrome ? "jz-garden-monochrome" : ""}`}><Image src={garden} alt="" fill priority={priority} sizes="100vw" className="object-cover" /><span className="jz-garden-shade absolute inset-0" /></div>;
}
