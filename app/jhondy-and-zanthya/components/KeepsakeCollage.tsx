import Image from "next/image";
import garden from "../assets/photos/ivory-rose-garden-v1.webp";
import roses from "../assets/photos/white-rose-details-v1.webp";

export default function KeepsakeCollage() {
  return <div className="jz-keepsake relative mx-auto w-full max-w-md" aria-hidden="true"><figure className="jz-print jz-print-garden absolute"><div className="relative aspect-square overflow-hidden"><Image src={garden} alt="" fill sizes="(max-width: 639px) 230px, 280px" className="object-cover" /></div><figcaption className="jz-script pt-3 text-center text-3xl">J &amp; Z</figcaption></figure><figure className="jz-print jz-print-detail absolute"><div className="relative aspect-[1/2] overflow-hidden"><Image src={roses} alt="" fill sizes="150px" className="object-cover" /></div></figure></div>;
}
