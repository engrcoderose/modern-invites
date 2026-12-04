import Image from "next/image";
import { SmartRsvpFlow } from "@/components/smart-rsvp";
import type { SmartRsvpTheme } from "@/components/smart-rsvp/theme";
import { coupleRsvpClosedMessage } from "@/components/smart-rsvp/RsvpClosedNotice";
import { wedding } from "../data/wedding";
import { photos } from "../data/media";
import { BrownFlowerWavyLine } from "../data/artwork";
import Reveal from "../components/Reveal";
import ArtworkScroll from "../components/motion/ArtworkScroll";

const theme: SmartRsvpTheme = {
  accent:"rgb(var(--ba-accent))",accentHover:"rgb(var(--ba-accent-dark))",heading:"rgb(var(--ba-ink))",
  border:"rgb(var(--ba-line))",borderSoft:"rgb(var(--ba-line) / .5)",soft:"rgb(var(--ba-paper))",softStrong:"rgb(var(--ba-sand))",
};

export default function RsvpSection() {
  return (
    <section id="rsvp" aria-labelledby="rsvp-title" className="ba-stationery ba-ivory-paper relative isolate overflow-hidden border-t border-[rgb(var(--ba-line))]/30 px-5 py-20 text-[rgb(var(--ba-ink))] sm:px-8 sm:py-28">
      <ArtworkScroll reverse className="absolute -left-16 top-3 w-52 -rotate-12 opacity-30 sm:-left-20 sm:top-8 sm:w-72"><Image src={BrownFlowerWavyLine} alt="" sizes="(max-width:639px) 208px,288px" className="h-auto w-full" /></ArtworkScroll>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-md"><figure className="ba-photo-mount relative aspect-[2/3] overflow-hidden"><Image src={photos.rsvp.src} alt={photos.rsvp.alt} fill quality={85} sizes="(max-width:487px) calc(100vw - 40px),448px" className="ba-photograph object-cover" style={{objectPosition:photos.rsvp.position}} /></figure></Reveal>
        <Reveal delay={.1} className="mx-auto w-full min-w-0 max-w-2xl">
          <div className="text-center">
            <h2 id="rsvp-title" className="font-meaCulpa text-5xl leading-[1.2] sm:text-6xl">Kindly <span className="ba-rsvp-word">RSVP</span> here</h2>
            <p className="mt-4 text-base leading-8">Find your invitation to let us know if you can join us.</p>
            <p className="mt-3 text-base font-semibold">On or before {wedding.rsvpDeadline}</p>
          </div>
          <SmartRsvpFlow
            eventSlug={wedding.rsvpEventSlug}
            accessMode="name_search"
            allowUnlistedReplies={false}
            theme={theme}
            className="mt-8"
            searchAppearance="minimal"
            searchHeader={{ title: "Find your invitation", titleClassName: "font-instrumentSerif text-3xl", showVerification: false }}
            partyDisplay={{ appearance: "minimal", showBackToSearch: true, householdNameClassName: "font-instrumentSerif text-3xl" }}
            closedMessage={coupleRsvpClosedMessage}
            closedTitleClassName="font-instrumentSerif text-3xl"
            fields={{ email: false, dietaryRestrictions: false, message: false }}
          />
        </Reveal>
      </div>
    </section>
  );
}
