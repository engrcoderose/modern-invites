"use client";

import Image from "next/image";
import type { InvitationPage } from "./types";
import { wedding } from "../data";
import { media } from "../data/media";
import { Venue } from "../components/venue";
import { photoPages } from "./photo-pages";
import { loveStoryPage } from "./love-story";
import { countdownPage } from "./countdown";

export function introductionPages(): InvitationPage[] {
  const storyPhotos = wedding.storyPhotos.slice(0, 30);
  return [
    {
      id: "home",
      label: "Invitation",
      tone: "ivory",
      content: (
        <div className="op-opening-layout flex flex-1 flex-col">
          <div className="op-opening-panel relative flex min-h-[420px] flex-1 flex-col items-center justify-center gap-6 px-10 py-24 text-center [@media(max-width:700px)]:px-7">
            <div data-op-reveal className="op-opening-logo relative aspect-square h-[clamp(110px,18svh,170px)] shrink-0 overflow-hidden">
              <Image
                src={media.illustration}
                alt={media.illustrationAlt}
                priority
                sizes="clamp(110px, 18svh, 170px)"
                className="op-opening-illustration absolute"
                draggable={false}
              />
            </div>
            <h1 className="op-couple-names flex w-full max-w-[800px] flex-col items-center text-[var(--op-invitation-ink)]">
              <span className="uppercase">{wedding.groomShort}</span><span className="my-2 text-[0.45em] tracking-[0.08em]">and</span><span className="uppercase">{wedding.brideShort}</span>
            </h1>
            <p className="max-w-[400px] text-[11px] uppercase leading-[1.8] tracking-[0.1em] sm:text-xs">
              <span className="block">{wedding.openingCaption}</span>
              {wedding.invitationMessage}
            </p>
            <p className="max-w-[400px] text-[11px] uppercase leading-[1.45] tracking-[0.08em] text-[var(--op-invitation-ink)] sm:text-xs">
              {wedding.invitationVerse.text}
              <span className="block">{wedding.invitationVerse.reference}</span>
            </p>
            <p className="op-script-heading !text-[34px] text-[var(--op-invitation-ink)] [@media(max-width:700px)]:!text-[28px]">
              {wedding.date}
            </p>
          </div>
        </div>
      ),
    },
    countdownPage(),
    loveStoryPage(),
    ...photoPages(storyPhotos, "A little of us", "our-photos"),
    {
      id: "the-day",
      label: "The Wedding Venue",
      tone: "woodland",
      content: (
        <div className="op-venues px-8 py-9 [@media(max-width:700px)]:flex [@media(max-width:700px)]:min-h-full [@media(max-width:700px)]:flex-col [@media(max-width:700px)]:px-3 [@media(max-width:700px)]:py-3">
          <h2 className="op-location-heading mb-8 flex flex-col items-center text-center" aria-label="Location Guide">
            <span className="op-location-script">Location</span>{" "}
            <span className="op-location-guide">GUIDE</span>
          </h2>
          <div className="grid grid-cols-2 gap-12 [@media(max-width:700px)]:flex-1 [@media(max-width:700px)]:grid-cols-1 [@media(max-width:700px)]:grid-rows-[repeat(2,minmax(min-content,1fr))] [@media(max-width:700px)]:gap-6">
            <Venue />
            <Venue reception />
          </div>
        </div>
      ),
    },
  ];
}
