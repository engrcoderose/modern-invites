import Image from "next/image";
import { FlowerBorder } from "../data/artwork";
import ArtworkScroll from "./motion/ArtworkScroll";

export default function FloralAccent({ className = "", sizes = "(max-width: 640px) 160px, 320px" }: { kind?: "corner"; className?: string; sizes?: string }) {
  return <ArtworkScroll reverse className={`ba-botanical absolute select-none ${className}`}><Image src={FlowerBorder} alt="" sizes={sizes} className="h-auto w-full" /></ArtworkScroll>;
}
