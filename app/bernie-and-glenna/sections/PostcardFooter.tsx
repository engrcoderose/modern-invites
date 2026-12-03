import Image from "next/image";
import { MapPin, Plane } from "lucide-react";
import Reveal from "../components/Reveal";
import firstPhoto from "../assets/memories/couple-8764.webp";
import secondPhoto from "../assets/memories/couple-8762.webp";
import celebrationPhoto from "../assets/bernie-and-glenna-celebration.webp";
import worldMap from "../assets/dress-code/world-map.webp";
import { wedding } from "../data/wedding";
import styles from "../styles/postcard-footer.module.css";

const photos = [firstPhoto, secondPhoto, celebrationPhoto];

export default function PostcardFooter() {
  return (
    <footer id="farewell" className={`${styles.footer} relative isolate overflow-hidden px-6 pb-8 pt-16 sm:px-12 sm:pt-24`}>
      <Image src={worldMap} alt="" fill sizes="100vw" className={`${styles.map} pointer-events-none -z-10 object-cover`} />
      <div className="relative mx-auto grid max-w-[760px] grid-cols-[28%_1fr] items-center pb-12 sm:pb-16">
        <Reveal variant="photo" className={`${styles.photoStrip} relative z-10 -mr-4 grid gap-1.5 p-1.5 sm:-mr-6 sm:gap-2 sm:p-2`}>
          {photos.map((photo, index) => <Image key={photo.src} src={photo} alt={`A happy moment with Bernie and Glenna, photo ${index + 1}`} sizes="(min-width: 900px) 200px, 25vw" className={`${styles.photo} h-auto w-full object-cover`} />)}
        </Reveal>
        <Reveal variant="photo" delay={0.12} className={`${styles.postcard} relative -ml-1 mt-12 px-5 pb-6 pt-5 sm:mt-20 sm:px-10 sm:pb-10 sm:pt-7`}>
          <div className="mb-8 flex items-start justify-between gap-3 sm:mb-12">
            <p className={`${styles.from} flex items-center gap-1.5`}><MapPin size={16} strokeWidth={1} aria-hidden="true" /><span>From our hearts</span></p>
            <div className={`${styles.postage} flex size-10 shrink-0 items-center justify-center sm:size-14`} aria-hidden="true"><Plane size={26} strokeWidth={1} /></div>
          </div>
          <Reveal as="p" variant="text" className={`${styles.message} mb-4 text-center`}>See you at<br />our forever</Reveal>
          <Reveal as="p" variant="text" delay={0.12} className={`${styles.names} mb-2 text-center`}>Bernie & Glenna</Reveal>
          <p className={`${styles.date} text-center`}>{wedding.date}</p>
          <div className="mt-7 flex justify-center gap-1 sm:mt-10" aria-hidden="true">{"LOVE".split("").map((letter) => <span key={letter} className={`${styles.letter} flex size-5 items-center justify-center sm:size-6`}>{letter}</span>)}</div>
        </Reveal>
      </div>
      <p className="relative mt-6 text-center text-xs">Made with love by Modern Invites</p>
    </footer>
  );
}
