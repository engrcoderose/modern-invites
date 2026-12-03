import Reveal from "../components/Reveal";
import { wedding } from "../data/wedding";
import styles from "../styles/wedding.module.css";

export default function WeddingHashtag() {
  return (
    <section id="wedding-hashtag" aria-labelledby="hashtag-heading" className="bg-[#edf1e9] px-6 py-16 text-center md:px-12 md:py-24">
      <Reveal as="h2" variant="text" id="hashtag-heading" className={`${styles.sectionHeading} mb-6`}>Our wedding hashtag</Reveal>
      <Reveal as="p" variant="text" delay={0.12} className="mx-auto max-w-3xl break-words text-lg font-medium leading-relaxed sm:text-2xl">#{wedding.hashtag.split(/(?=Extraor)/).map((part, index) => <Fragment key={part}>{index > 0 && <wbr />}{part}</Fragment>)}</Reveal>
    </section>
  );
}
import { Fragment } from "react";
