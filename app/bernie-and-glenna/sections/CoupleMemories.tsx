import Image from "next/image";
import Reveal from "../components/Reveal";
import firstPhoto from "../assets/memories/couple-8764.webp";
import secondPhoto from "../assets/memories/couple-8762.webp";
import stamp from "../assets/passport/initial-stamp.webp";
import sydneyStamp from "../assets/passport/sydney-stamp.webp";
import philippinesStamp from "../assets/passport/ph-stamp.webp";
import travelStamp from "../assets/passport/stamp-1.webp";
import stampPattern from "../assets/countdown/bg-countdown.webp";
import styles from "../styles/memories.module.css";

const memories = [
  { image: firstPhoto, caption: "Bernie & Glenna", alt: "Bernie and Glenna smiling beneath floral decorations", style: styles.firstPhoto },
  { image: secondPhoto, caption: "Together, always", alt: "Bernie and Glenna sharing a happy selfie", style: styles.secondPhoto },
];

export default function CoupleMemories() {
  return (
    <section id="couple-memories" aria-label="Memories of Bernie and Glenna" className={`${styles.section} relative isolate flex min-h-svh items-center justify-center overflow-hidden px-8 py-24 sm:px-14 sm:py-32`}>
      <div aria-hidden="true" className={`${styles.stampPattern} pointer-events-none absolute inset-0 -z-10`} style={{ backgroundImage: `url(${stampPattern.src})` }} />
      <Reveal variant="photo" className="relative mx-auto grid w-full max-w-[640px] grid-cols-2 gap-2 px-3 sm:gap-5">
        <Reveal variant="stamp" delay={0.15} className="pointer-events-none absolute -left-5 -top-20 z-10 w-24 sm:-left-10 sm:-top-24 sm:w-36"><Image src={sydneyStamp} alt="" sizes="(min-width: 640px) 144px, 96px" className={`${styles.sydneyStamp} h-auto w-full`} /></Reveal>
        {memories.map((memory) => (
          <figure key={memory.caption} className={`${styles.photoPrint} ${memory.style} relative min-w-0 p-1.5 pb-0 sm:p-2 sm:pb-0`}>
            <Image src={memory.image} alt={memory.alt} sizes="(min-width: 768px) 300px, (min-width: 640px) 40vw, 42vw" className="h-auto w-full" />
            <figcaption className={`${styles.caption} -mx-1.5 mt-1.5 px-1 py-3 text-center sm:-mx-2 sm:mt-2 sm:py-4`}>{memory.caption}</figcaption>
          </figure>
        ))}
        <Reveal variant="stamp" delay={0.25} className="pointer-events-none absolute -bottom-14 -left-2 z-10 w-20 sm:-bottom-9 sm:w-[120px]"><Image src={stamp} alt="" sizes="(min-width: 640px) 120px, 80px" className={`${styles.stamp} h-auto w-full`} /></Reveal>
        <Reveal variant="stamp" delay={0.2} className="pointer-events-none absolute -right-4 -top-10 z-10 w-16 sm:-right-9 sm:-top-12 sm:w-[88px]"><Image src={travelStamp} alt="" sizes="(min-width: 640px) 88px, 64px" className={`${styles.travelStamp} h-auto w-full`} /></Reveal>
        <Reveal variant="stamp" delay={0.3} className="pointer-events-none absolute -bottom-20 right-0 z-10 w-14 sm:-bottom-24 sm:right-3 sm:w-20"><Image src={philippinesStamp} alt="" sizes="(min-width: 640px) 80px, 56px" className={`${styles.philippinesStamp} h-auto w-full`} /></Reveal>
      </Reveal>
    </section>
  );
}
