import { Clouds } from "../components/Artwork";
import styles from "../styles/invitation.module.css";

export default function Closing() {
  return <section className={`${styles.cloudSurface} relative overflow-hidden px-6 py-20 text-center sm:py-28`}>
    <Clouds />
    <div className="relative">
    <p className={`${styles.script} mb-6 text-6xl`} aria-hidden="true">AR</p>
    <h2 className={`${styles.serif} text-4xl italic sm:text-5xl`}>See you on my special day.</h2>
    <p className="mx-auto mt-5 max-w-md leading-7">Your presence will make this celebration even more meaningful. Thank you for being part of my beginning.</p>
    </div>
  </section>;
}
