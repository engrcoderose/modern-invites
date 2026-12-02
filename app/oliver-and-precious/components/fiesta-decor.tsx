import Image from "next/image";
import abaniko from "../assets/design/abaniko-reference.webp";

export function AbanikoFan({ className = "" }: { className?: string }) {
  return <Image src={abaniko} alt="" aria-hidden="true" sizes="110px" className={className} />;
}
