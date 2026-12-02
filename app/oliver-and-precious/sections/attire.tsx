import Image from "next/image";
import { Ornament } from "../components/artwork";
import guestAttire from "../assets/design/attire-guests-transparent.webp";
import sponsorAttire from "../assets/design/attire-sponsors-transparent.webp";
import { attireDetails } from "../data";
import type { InvitationPage } from "./types";

const attireImages = { guests: guestAttire, sponsors: sponsorAttire };

export function attirePage(): InvitationPage {
  return {
    id: "attire",
    label: attireDetails.title,
    tone: "lavender",
    content: (
      <div className="op-attire-page flex flex-col items-center gap-6 sm:gap-8">
        <h2 className="op-attire-title">{attireDetails.guideTitle}</h2>
        <p className="op-body">{attireDetails.introduction}</p>
        <Ornament className="op-ornament !m-0" />
        <div className="grid w-full grid-cols-1 gap-12 pb-20 md:grid-cols-2 md:gap-8">
          {attireDetails.groups.map((group) => (
            <section key={group.id} aria-labelledby={`attire-${group.id}`} className="flex min-w-0 flex-col items-center gap-3">
              <h3 id={`attire-${group.id}`} className="op-attire-group-title">{group.title}</h3>
              <p className="op-attire-formality">{group.formality}</p>
              <p className="text-sm leading-relaxed">{group.colorRequest}</p>
              <Image src={attireImages[group.id as keyof typeof attireImages]} alt={group.imageAlt} sizes="(max-width: 700px) 82vw, (max-width: 1000px) 42vw, 460px" className="mt-3 h-auto w-full max-w-[460px]" />
            </section>
          ))}
        </div>
      </div>
    ),
  };
}
