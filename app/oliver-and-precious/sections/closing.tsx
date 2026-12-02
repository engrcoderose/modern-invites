"use client";

import type { InvitationPage } from "./types";
import { FaqStationery } from "../components/faq-stationery";
import { Ornament } from "../components/artwork";
import RsvpFlow from "../components/rsvp-flow";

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
      tone: "lavender",
      content: (
        <div className="op-rsvp-page relative">
          <div className="op-rsvp-plaque relative mx-auto mb-7 w-[245px] max-w-[85%] px-7 py-5">
            <div
              className="pointer-events-none absolute -top-3 inset-x-0 flex justify-center"
              aria-hidden="true"
            >
              <Ornament className="h-6 w-[76px] rounded-full bg-[var(--op-pink-soft)] px-2 text-[var(--op-pink)]" />
            </div>
            <h2 className="whitespace-nowrap text-center">Kindly Reply</h2>
          </div>
          <div className="op-rsvp-card py-[30px] px-[35px] [@media(max-width:700px)]:px-[22px]">
            <p className="op-body">
              Find your invitation to let us know if you can join us.
            </p>
            <RsvpFlow />
          </div>
        </div>
      ),
    },
  ];
}
