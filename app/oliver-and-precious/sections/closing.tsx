"use client";

import type { InvitationPage } from "./types";
import Image from "next/image";
import { FaqStationery } from "../components/faq-stationery";
import RsvpFlow from "../components/rsvp-flow";
import { wedding } from "../data";
import { media } from "../data/media";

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
          <div className="op-rsvp-card w-full px-[35px] py-[30px] [@media(max-width:700px)]:px-[22px]">
            <Image src={media.monogram} alt="Oliver & Precious monogram" width={96} height={96} className="mx-auto mb-4 block size-24" />
            {wedding.rsvpDeadline && <p className="text-sm uppercase leading-[1.8] tracking-[0.04em]">
              We kindly ask our guests to give their answer before <span className="block font-semibold">{wedding.rsvpDeadline}</span>
            </p>}
            <RsvpFlow />
          </div>
        </div>
      ),
    },
  ];
}
