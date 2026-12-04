import { wedding as details, story, pending } from "./wedding";

// Adapt the reference's presentation shape without duplicating confirmed content.
export const wedding = {
  ...details,
  time: details.ceremonyTime,
  entourageCallTime: details.entrance,
  story: {
    title: "Ours began with a childhood friendship",
    chapters: [{
      title: "Our story",
      paragraphs: [...story, "Our next chapter begins with “I do.”"],
    }],
  },
};

export { faqs } from "./wedding";
export const giftNote = pending.giftNote || "Sharing this day with the people we love means so much to us. Any gift or registry details will be shared once confirmed.";
export const giftRegistries: { name: string; description?: string; url: string }[] = [];
