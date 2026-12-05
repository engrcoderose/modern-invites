import Image from "next/image";
import formalAttire from "../assets/design/attire-formal-pastels.webp";
import { designMedia } from "../data/design-media";
import { attireDetails } from "../data";
import type { InvitationPage } from "./types";

export function attirePage(): InvitationPage {
  return {
    id: "attire",
    label: attireDetails.title,
    tone: "white",
    content: (
      <div className="op-attire-page flex flex-col items-center gap-6 sm:gap-8">
        <div className="flex flex-col items-center gap-2">
          <h2 className="op-attire-title">{attireDetails.title}</h2>
          <p className="op-attire-subtitle uppercase">{attireDetails.subtitle}</p>
        </div>
        <p className="op-body op-attire-introduction max-w-[640px]">{attireDetails.introduction}</p>
        <Image src={designMedia.callaLilies} alt="" aria-hidden="true" sizes="72px" className="h-auto w-[72px]" />
        <div className="grid w-full grid-cols-1 gap-12 pb-20">
          {attireDetails.groups.map((group) => (
            <section key={group.id} aria-labelledby={`attire-${group.id}`} className="flex min-w-0 flex-col items-center gap-3">
              <h3 id={`attire-${group.id}`} className="op-attire-group-title">{group.title}</h3>
              <p className="op-attire-formality">{group.formality}</p>
              <dl className="space-y-4 text-sm leading-relaxed sm:text-base">
                <div><dt className="font-semibold">{group.womenLabel}</dt><dd>{group.women}</dd></div>
                <div><dt className="font-semibold">{group.menLabel}</dt><dd>{group.men}</dd></div>
              </dl>
              <Image src={formalAttire} alt={group.imageAlt} sizes="(max-width: 700px) 82vw, (max-width: 900px) 80vw, 600px" className="mt-5 h-auto w-full max-w-[600px]" />
            </section>
          ))}
        </div>
      </div>
    ),
  };
}
