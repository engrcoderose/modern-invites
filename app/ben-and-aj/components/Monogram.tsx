import Image from "next/image";
import brown from "../assets/monogram/aj-ben-brown-v1.png";
import ivory from "../assets/monogram/aj-ben-ivory-v1.png";

export default function Monogram({ className = "", light = false, sizes = "48px" }: { className?: string; light?: boolean; sizes?: string }) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Image src={light ? ivory : brown} alt="Ben and AJ monogram" fill sizes={sizes} className="object-contain" />
    </span>
  );
}
