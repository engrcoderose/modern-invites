"use client";
import type { InvitationPage } from "./types";
import { entourage, wedding } from "../data";
import { PartyGroup } from "../components/party";
export function entouragePages(): InvitationPage[] {
  return [{ id: "entourage", label: "Wedding Party", tone: "blush", content: (
    <div className="op-parents-page flex flex-col items-center gap-8 sm:gap-10">
      <h2 className="op-party-heading">Wedding Party</h2>
      <div className="grid w-full max-w-[680px] grid-cols-2 items-start gap-5 sm:gap-10">
        <PartyGroup title="Groom" names={[{ name: wedding.groom }]} />
        <PartyGroup title="Bride" names={[{ name: wedding.bride }]} />
      </div>
      <svg viewBox="0 0 220 32" fill="none" aria-hidden="true" className="h-8 w-[190px] text-[var(--op-pink-ink)] opacity-75 sm:w-[220px]">
        <path d="M8 16h64m76 0h64" stroke="currentColor" strokeWidth="0.7" />
        <path d="M72 16c10 0 17-10 25-10 6 0 8 7 3 9-4 2-7-2-5-5m53 6c-10 0-17-10-25-10-6 0-8 7-3 9 4 2 7-2 5-5" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M102 16l8-10 8 10-8 10-8-10Z" stroke="currentColor" strokeWidth="0.8" />
        <path d="M110 12v8" stroke="currentColor" strokeWidth="0.6" />
      </svg>
      <div className="grid w-full max-w-[680px] grid-cols-2 items-start gap-5 sm:gap-10">
        <PartyGroup title="Parents of the Groom" names={entourage.groomParents.length ? entourage.groomParents : [{ name: "To be announced" }]} />
        <PartyGroup title="Parents of the Bride" names={entourage.brideParents} />
      </div>
      <PartyGroup title="Officiating Minister" names={[{ name: entourage.officiatingMinister || "To be announced" }]} />
    </div>
  ) }];
}
