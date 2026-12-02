import Image from "next/image";
import botanicalCorners from "../assets/design/botanical-corners.webp";

export function BotanicalOrnament({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <Image src={botanicalCorners} alt="" className="h-full w-full object-contain" sizes="(max-width: 700px) 220px, 300px" priority={priority} />
    </div>
  );
}
