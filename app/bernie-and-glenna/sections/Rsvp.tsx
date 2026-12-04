import Image from "next/image";
import Reveal from "../components/Reveal";
import guestQr from "../assets/guest-qr.png";
import { wedding } from "../data/wedding";
import styles from "../styles/rsvp.module.css";

export default function Rsvp() {
  return (
    <section id="rsvp" className={`${styles.section} px-6 py-20 text-center md:px-12 md:py-28`} aria-labelledby="rsvp-heading">
      <div className="mx-auto max-w-xl">
        <Reveal as="h2" variant="text" id="rsvp-heading" className={`${styles.heading} mb-10 sm:mb-12`}>Kindly<br />RSVP</Reveal>
        <Reveal as="p" variant="text" className={styles.message}>We have reserved a special seat for you, and we hope to share this beautiful moment with you. Please let us know if you’ll be there as we say “I do” by confirming your attendance on or before</Reveal>
        <Reveal as="p" variant="text" delay={0.1} className={`${styles.deadline} mt-7`}><time dateTime={wedding.deadlineDate}>{wedding.deadline} ({wedding.deadlineWeekday})</time></Reveal>
        <Reveal variant="stamp" className="mt-10 sm:mt-12">
          <a href={wedding.rsvpUrl} target="_blank" rel="noopener noreferrer" className={`${styles.qrLink} inline-flex max-w-full flex-col items-center gap-5 p-2`} aria-label="Open Bernie and Glenna’s RSVP page (opens in a new tab)">
            <span className="inline-block max-w-full bg-white p-4"><Image src={guestQr} alt="Scan this QR code to RSVP for Bernie and Glenna’s wedding" width={224} height={221} unoptimized className="h-auto w-56 max-w-full" /></span>
            <span className={styles.qrCaption}>Scan here to<br />RSVP</span>
          </a>
          <p className="mt-3 text-sm">Or tap the code to respond. Opens in a new tab.</p>
        </Reveal>
        <Reveal as="p" variant="text" className="mt-10 text-sm leading-7">{wedding.guestNote}</Reveal>
        <div className="mt-3"><a href={`mailto:${wedding.email}`} className={`${styles.contactLink} inline-flex min-h-11 items-center px-2 text-sm`}>Contact Glenna</a></div>
      </div>
    </section>
  );
}
