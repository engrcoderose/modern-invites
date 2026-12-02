"use client";

import type { InvitationActions, InvitationPage } from "./types";
import { introductionPages } from "./introduction";
import { entouragePages } from "./entourage";
import { timelinePages } from "./timeline";
import { detailPages } from "./details";
import { closingPages } from "./closing";

export function createInvitationPages(actions: InvitationActions): InvitationPage[] {
  const pages = [...introductionPages(), ...timelinePages(), ...entouragePages(), ...detailPages(actions), ...closingPages()];
  const sectionOrder = [
    "home", "save-the-date", "entourage", "our-story", "attire", "gifts",
    "questions", "timeline", "the-day", "rsvp",
  ];
  const position = (id: string) => {
    const index = sectionOrder.indexOf(id);
    return index === -1 ? sectionOrder.length : index;
  };
  return pages.sort((a, b) => position(a.id) - position(b.id));
}
