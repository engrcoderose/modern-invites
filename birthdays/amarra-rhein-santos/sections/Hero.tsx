import Image from "next/image";
import localFont from "next/font/local";
import heroImage from "../assets/hero-image.png";
import topPaper from "../assets/paper-border.png";
import bottomPaper from "../assets/paper-border-bottom.png";
import pinkButterfly from "../assets/butterfly-2.png";
import pastelButterfly from "../assets/butterfly.png";
import sideButterfly from "../assets/butterfly-3.png";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

const birthdayFont = localFont({ src: "../assets/fonts/pagkaki-regular.woff2", weight: "400", style: "normal", display: "swap" });

export default function Hero({ opened }: { opened: boolean }) {
  return (
    <section id="home" aria-label="Amarra’s fifth birthday invitation" className={`${styles.hero} relative isolate mx-auto w-full max-w-2xl scroll-mt-20 overflow-hidden text-center`}>
      <Image src={topPaper} alt="" className={`${styles.paperTop} pointer-events-none absolute inset-x-0 top-0 z-10 h-auto w-full`} sizes="(max-width: 672px) 165vw, 1109px" priority />
      <Image src={bottomPaper} alt="" className={`${styles.paperBottom} pointer-events-none absolute inset-x-0 bottom-0 z-10 w-full`} sizes="(max-width: 672px) 100vw, 672px" />
      <div className={`${opened ? styles.heroReveal : ""} absolute inset-0 z-20`}>
        <p className={styles.inviteLine}>You are invited to celebrate</p>
        <h1 className={`${birthdayFont.className} ${styles.birthdayTitle}`}>
          <span className={`${styles.heroName} block`}>Amarra’s</span>
          <span className={`${styles.heroBirthday} block`}>{event.age}<sup>th</sup> birthday</span>
        </h1>
        <Image src={heroImage} alt="Amarra Rhein Santos in a torn-paper portrait frame with a pink crown" sizes="(max-width: 672px) 65vw, 437px" className={`${styles.heroPortrait} absolute h-auto`} />
        <Image src={pinkButterfly} alt="" sizes="(max-width: 672px) 18vw, 121px" className={`${styles.heroButterfly} ${styles.butterflyLeft} pointer-events-none absolute h-auto`} />
        <Image src={sideButterfly} alt="" sizes="(max-width: 672px) 10vw, 67px" className={`${styles.heroButterfly} ${styles.butterflySide} pointer-events-none absolute h-auto`} />
        <Image src={sideButterfly} alt="" sizes="(max-width: 672px) 9vw, 60px" className={`${styles.heroButterfly} ${styles.butterflyLower} pointer-events-none absolute h-auto`} />
        <Image src={pastelButterfly} alt="" sizes="(max-width: 672px) 15vw, 101px" className={`${styles.heroButterfly} ${styles.butterflyPastel} pointer-events-none absolute h-auto`} />
        <p className={`${birthdayFont.className} ${styles.birthdayDate} uppercase`}>{event.date.replace("December", "Dec")}</p>
        <div className={styles.partyCopy}>
          <p>{event.day} · {event.time}</p>
          <p>{event.venue} · {event.address}</p>
        </div>
      </div>
    </section>
  );
}
