import Image from "next/image";
import pinkButterfly from "../assets/butterfly-2.png";
import pastelButterfly from "../assets/butterfly.png";
import sideButterfly from "../assets/butterfly-3.png";
import paper from "../assets/paper-border-bottom.png";
import styles from "../styles/invitation.module.css";

type DecorationStyle = "ribbon" | "wish" | "party";

export default function SectionDecorations({ variant = "party" }: { variant?: DecorationStyle }) {
  const butterfly = variant === "wish" ? pastelButterfly : variant === "ribbon" ? sideButterfly : pinkButterfly;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Image src={butterfly} alt="" sizes="(max-width: 639px) 48px, 76px" className={`${styles.sectionButterfly} ${styles.sectionButterflyTop} absolute h-auto w-12 sm:w-[76px]`} />
      <Image src={variant === "wish" ? sideButterfly : pastelButterfly} alt="" sizes="(max-width: 639px) 40px, 60px" className={`${styles.sectionButterfly} ${styles.sectionButterflyBottom} absolute h-auto w-10 sm:w-[60px]`} />
      <Image src={paper} alt="" sizes="(max-width: 639px) 140px, 220px" className={`${styles.sectionPaper} absolute bottom-0 left-0 h-auto w-36 sm:w-56`} />
    </div>
  );
}
