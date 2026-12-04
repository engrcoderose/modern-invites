import Image from "next/image";
import { pending } from "../data/wedding";
import Reveal from "../components/Reveal";
import AmbientArtwork from "../components/motion/AmbientArtwork";
import plaque from "../assets/artwork/sharing-cream-oval-v1.webp";
import lily from "../assets/artwork/sharing-white-lily-v1.webp";
import framedFlorals from "../assets/artwork/sharing-framed-florals-v1.webp";
import velvet from "../assets/artwork/sharing-brown-velvet-v1.webp";

export default function Sharing() {
  return (
    <section id="photo-sharing" aria-labelledby="photo-sharing-title" className="relative isolate overflow-hidden bg-[#211512] px-6 pb-16 pt-14 text-center sm:px-20 sm:pb-24 sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <Image src={velvet} alt="" sizes="(max-width:420px) 420px,100vw" className="h-auto w-full min-w-[420px] max-w-none shrink-0 rotate-90" />
      </div>
      <Reveal className="ba-sharing-plaque relative mx-auto aspect-[1480/1063] w-full max-w-[900px]" y={18}>
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[139.23%] w-[71.82%] -translate-x-1/2 -translate-y-1/2 rotate-90">
          <Image src={plaque} alt="" fill sizes="(min-width:1060px) 646px,(min-width:640px) calc((100vw - 160px) * .7182),calc((100vw - 48px) * .7182)" className="object-contain" />
        </div>
        <AmbientArtwork className="absolute -top-[5%] left-[6%] z-20 w-[20%] -rotate-12"><Image src={lily} alt="" sizes="(min-width:1060px) 180px,(min-width:640px) calc((100vw - 160px) * .2),calc((100vw - 48px) * .2)" className="h-auto w-full" /></AmbientArtwork>
        <AmbientArtwork reverse className="absolute -bottom-[7%] -right-[2%] z-20 w-[32%]"><Image src={framedFlorals} alt="" sizes="(min-width:1060px) 288px,(min-width:640px) calc((100vw - 160px) * .32),calc((100vw - 48px) * .32)" className="h-auto w-full" /></AmbientArtwork>
        <h2 id="photo-sharing-title" className="ba-sharing-title absolute inset-x-[10%] top-[14%] font-meaCulpa font-normal leading-tight">Capture the <span className="text-[#583d31]">love.</span></h2>
        <p className="ba-sharing-message absolute inset-x-[5%] top-[42%] leading-[1.4] sm:inset-x-[19%]"><span className="block whitespace-nowrap sm:inline sm:whitespace-normal">Our ceremony is not unplugged. We would</span>{" "}<span className="block whitespace-nowrap sm:inline sm:whitespace-normal">love to see this day through your eyes.</span></p>
        {pending.photoUploadUrl ? <a href={pending.photoUploadUrl} target="_blank" rel="noreferrer" className="absolute left-1/2 top-[62%] inline-flex min-h-12 -translate-x-1/2 items-center justify-center border border-[#7d815b] bg-[#636B2F] px-5 py-3 text-xs text-[rgb(var(--ba-ivory))] sm:text-base">Share your photos</a> : <div className="absolute left-1/2 top-[61%] flex aspect-square w-[20%] -translate-x-1/2 items-center justify-center border border-[#8b8e67] p-1 text-[#626a38]">
          <p className="ba-sharing-pending leading-tight">QR code<br />to follow</p>
          <span className="sr-only">Photo-sharing link and QR code to follow.</span>
        </div>}
      </Reveal>
    </section>
  );
}
