import Image from "next/image";
import { Teddy } from "../components/Artwork";
import cloud from "../assets/cloud-design-2.webp";
import styles from "../styles/invitation.module.css";

export default function LittleBlessing() {
  return <section className="relative overflow-hidden px-6 py-16 sm:py-24">
    <div className="relative mx-auto grid max-w-3xl items-center gap-10 sm:grid-cols-2 sm:gap-16">
      <Teddy variant="blessing" />
      <div className="text-center sm:text-left">
        <Image src={cloud} alt="" unoptimized className="mx-auto mb-6 h-auto w-28 sm:mx-0" />
        <h2 className={`${styles.serif} text-3xl italic leading-relaxed sm:text-4xl`}>A precious gift from above,<br />surrounded by faith, blessed with love.</h2>
        <p className="mt-5 leading-7">A special day made sweeter with you.</p>
      </div>
    </div>
  </section>;
}
