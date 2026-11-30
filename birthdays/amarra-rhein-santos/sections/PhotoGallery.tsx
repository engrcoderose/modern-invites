import ScrollReveal from "../../../components/landing/ScrollReveal";
import Image from "next/image";
import SectionDecorations from "../components/SectionDecorations";
import seatedPortrait from "../assets/amarra-portrait-2.webp";
import standingPortrait from "../assets/amarra-portrait-3.webp";
import styles from "../styles/invitation.module.css";

const photos = [
  { src: seatedPortrait, alt: "Amarra seated in her cream dress, resting her cheek on her hand" },
  { src: standingPortrait, alt: "Amarra standing and holding the skirt of her cream birthday dress" },
];

export default function PhotoGallery() {
  return (
    <section aria-labelledby="photos-title" className={`${styles.gallerySection} relative isolate px-6 py-16 text-center sm:px-12 sm:py-24`}>
      <SectionDecorations />
      <ScrollReveal className="mx-auto max-w-4xl" duration={0.85} distance={22} amount={0.08}>
      <h2 id="photos-title" className={`${styles.serif} text-5xl sm:text-6xl`}>A little moment of magic</h2>
      <p className="mt-5 leading-7">All dressed up for my big day.</p>
      <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-10">
        {photos.map(photo => (
          <figure key={photo.alt} className={`${styles.galleryFrame} relative mx-auto w-full max-w-sm p-3 pb-6 sm:even:mt-12`}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 431px) calc(100vw - 72px), (max-width: 639px) 360px, (max-width: 895px) calc((100vw - 184px) / 2), 356px" className="object-cover" placeholder="blur" />
            </div>
          </figure>
        ))}
      </div>
      </ScrollReveal>
    </section>
  );
}
