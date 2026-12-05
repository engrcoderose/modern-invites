"use client";

import type { InvitationPage } from "./types";
import Image from "next/image";
import { FaqStationery } from "../components/faq-stationery";
import RsvpFlow from "../components/rsvp-flow";
import { wedding } from "../data";
import { media } from "../data/media";
import { RsvpCardArtwork } from "../components/invitation-artwork";

export function closingPages(): InvitationPage[] {
  return [
    {
      id: "questions",
      label: "FAQs",
      tone: "ivory",
      content: <FaqStationery />,
    },
    {
      id: "rsvp",
      label: "RSVP",
      tone: "white",
      content: (
        <div className="op-rsvp-page relative flex flex-col items-center gap-7">
          <h2 className="op-rsvp-heading text-center">RSVP</h2>
          <div className="op-rsvp-card relative isolate w-full px-[22px] py-[30px] sm:px-[35px]">
            <RsvpCardArtwork />
            <div className="relative z-[1]">
              <Image src={media.monogram} alt="Oliver & Precious monogram" width={128} height={112} sizes="(min-width: 640px) 128px, 112px" className="mx-auto mb-4 block h-auto w-28 sm:w-32" />
              {wedding.rsvpDeadline && <p className="text-[13px] uppercase leading-[1.45] tracking-[0.02em] sm:text-sm">
                We kindly ask our guests to give their answer before <span className="mt-1 block text-lg font-semibold leading-snug sm:text-[22px]">{wedding.rsvpDeadline}</span>
              </p>}
              <RsvpFlow />
            </div>
          </div>
        </div>
      ),
    },
  ];
}
