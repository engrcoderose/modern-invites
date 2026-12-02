import Image from "next/image";
import { Plane } from "lucide-react";
import photo from "../assets/bernie-and-glenna.jpg";
import celebrationPhoto from "../assets/bernie-and-glenna-celebration.webp";
import heart from "../assets/passport/heart.webp";
import passport from "../assets/passport/passport.webp";
import philippines from "../assets/passport/ph-stamp.webp";
import initials from "../assets/passport/initial-stamp.webp";
import travel from "../assets/passport/stamp-1.webp";
import sydney from "../assets/passport/sydney-stamp.webp";
import { wedding } from "../data/wedding";
import styles from "../styles/passport-hero.module.css";

function FlightPath({ className }: { className: string }) {
  return (
    <div className={`${className} pointer-events-none absolute hidden md:block`} aria-hidden="true">
      <svg viewBox="0 0 240 180" fill="none" className="h-auto w-full">
        <path d="M8 146C93 183 187 88 144 59C106 32 79 91 116 103C168 121 219 57 205 13M96 137C50 130 27 100 42 80C61 58 86 76 89 93C88 57 120 38 139 55" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" />
      </svg>
      <Plane className="absolute right-[7%] top-0 -rotate-45" size={35} fill="currentColor" strokeWidth={1} />
    </div>
  );
}

export default function PassportHero() {
  return (
    <section id="invitation" className={`${styles.hero} relative isolate overflow-hidden px-4 py-8 sm:px-8 sm:py-12`} aria-labelledby="couple-names">
      <FlightPath className={`${styles.flightLeft} left-[calc(50%-520px)] top-8 w-56`} />
      <FlightPath className={`${styles.flightRight} right-[calc(50%-520px)] top-20 w-56`} />
      <div className={`${styles.sheet} relative mx-auto w-full max-w-[560px] overflow-hidden`}>
        <Image src={passport} alt="" fill priority sizes="(min-width: 624px) 560px, calc(100vw - 32px)" className="pointer-events-none object-fill" />
        <div className={`${styles.pageContent} relative`}>
          <div className="relative text-center">
            <svg viewBox="0 0 320 54" role="img" aria-label="Kindly join us for the wedding of" className={`${styles.curvedInvitation} mx-auto w-[76%]`}>
              <defs><path id="bg-invitation-arc" d="M22 51 Q160 -22 298 51" /></defs>
              <text><textPath href="#bg-invitation-arc" startOffset="50%" textAnchor="middle">KINDLY JOIN US FOR THE WEDDING OF</textPath></text>
            </svg>
            <Image src={heart} alt="" className="mx-auto mb-1 h-auto w-[10%]" sizes="48px" />
            <h1 id="couple-names" className={`${styles.names} mb-3`}>{wedding.names}</h1>
            <div className={`${styles.topPortrait} relative mx-auto w-[32%] p-1.5`}>
              <Image src={photo} alt="Bernie and Glenna smiling together" className="aspect-square h-auto w-full object-cover object-top" sizes="(min-width: 624px) 145px, 27vw" priority />
            </div>
            <Image src={sydney} alt="" className={`${styles.sydneyStamp} pointer-events-none absolute -left-[1%] bottom-0 h-auto w-[27%]`} sizes="150px" />
            <Image src={travel} alt="" className="pointer-events-none absolute -right-[1%] bottom-0 h-auto w-[20%] rotate-[16deg]" sizes="112px" />
          </div>

          <h2 className={`${styles.passportTitle} mb-3 mt-6 pb-2 text-center`}>Passport to marriage</h2>
          <div className="grid grid-cols-[35%_1fr] items-start gap-4 sm:gap-5">
            <div className={`${styles.lowerPortrait} relative mt-1 p-1.5`}>
              <Image src={celebrationPhoto} alt="Bernie and Glenna dressed for a celebration" className={`${styles.portraitPhoto} h-auto w-full object-cover`} sizes="(min-width: 624px) 155px, 28vw" />
              <Image src={initials} alt="" className="pointer-events-none absolute -bottom-6 -left-5 h-auto w-[46%] -rotate-12" sizes="80px" />
            </div>
            <div className={styles.details}>
              <dl className={`${styles.documentCodes} mb-2 grid grid-cols-3 gap-2 pb-2`}>
                <div><dt>Type</dt><dd>Wedding</dd></div>
                <div><dt>Code</dt><dd>PHL</dd></div>
                <div><dt>Date</dt><dd>100127</dd></div>
              </dl>
              <dl className="space-y-2">
                <div><dt>Names</dt><dd>{wedding.groom}<br /><span className={styles.nameAnd}>&</span> {wedding.bride}</dd></div>
                <div><dt>Date</dt><dd><time dateTime="2027-01-10">10 January 2027</time></dd></div>
                <div><dt>Time</dt><dd>1:00 PM <span className={styles.timezone}>(Philippine time)</span></dd></div>
                <div className="relative pr-[28%]"><dt>Ceremony</dt><dd>St. Francis Xavier Parish Church<br />Buntay, Abuyog, Leyte</dd><Image src={philippines} alt="" className="pointer-events-none absolute -right-1 top-0 h-auto w-[27%] rotate-12" sizes="80px" /></div>
              </dl>
            </div>
          </div>
          <p className={`${styles.machineLine} mb-1 mt-6 text-center`} aria-hidden="true">BG&lt;&lt;BERNIE&lt;AND&lt;GLENNA&lt;&lt;10012027&lt;&lt;FOREVER</p>
          <p className={`${styles.closing} text-center`}>Our greatest journey begins with you.</p>
        </div>
      </div>
    </section>
  );
}
