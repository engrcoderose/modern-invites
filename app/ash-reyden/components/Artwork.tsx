import Image from "next/image";
import flags from "../assets/design-flags.webp";
import cloud from "../assets/cloud-design.webp";
import softCloud from "../assets/cloud-design-2.webp";
import teddy from "../assets/teddybear-rainbow.webp";
import styles from "../styles/invitation.module.css";

export function Bunting() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden">
    <Image src={flags} alt="" priority unoptimized className="h-auto w-[459px] max-w-none shrink-0 sm:w-[600px]" />
  </div>;
}

export function Clouds() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <Image src={softCloud} alt="" unoptimized className={`${styles.leftCloud} absolute left-[-3%] top-[19%] h-auto w-[22%] max-w-44`} />
    <Image src={cloud} alt="" unoptimized className={`${styles.rightCloud} absolute right-[-2%] top-[9%] h-auto w-[21%] max-w-40`} />
    <Image src={softCloud} alt="" unoptimized className="absolute right-[6%] top-[40%] h-auto w-[10%] max-w-20 opacity-75" />
  </div>;
}

export function Teddy({ variant = "cover" }: { variant?: "cover" | "blessing" }) {
  return <Image src={teddy} alt="" aria-hidden="true" priority={variant === "cover"} unoptimized className={`relative mx-auto h-auto ${variant === "cover" ? "w-40 sm:w-48" : "w-full max-w-[285px]"}`} />;
}
