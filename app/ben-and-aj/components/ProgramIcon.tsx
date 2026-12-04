import { Church, Martini, MicVocal, PartyPopper, UtensilsCrossed } from "lucide-react";
import type { TimelineEvent } from "../types";

const icons = { entrance: Church, cocktails: Martini, program: MicVocal, dinner: UtensilsCrossed, party: PartyPopper };

export default function ProgramIcon({ name }: { name: TimelineEvent["icon"] }) {
  if (name === "ceremony") {
    return <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="h-full w-full">
      <ellipse cx="18" cy="27" rx="12" ry="8" transform="rotate(-36 18 27)" />
      <ellipse cx="18" cy="27" rx="9" ry="5.5" transform="rotate(-36 18 27)" />
      <path d="M23 21 C28 17 40 18 43 25 C47 34 29 41 23 33 M25 25 C30 22 39 22 40 27 C41 32 31 36 27 32 M10 15 L11 10 L17 7 L22 10 L23 15 M11 10 L17 15 L22 10" />
    </svg>;
  }
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1} className="h-full w-full" />;
}
