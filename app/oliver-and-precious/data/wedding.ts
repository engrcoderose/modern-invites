export type EntourageName = { name: string; needsReview?: boolean };
export type Photo = { src: string; alt: string };

// Names, date and venues are confirmed. Replace remaining pending details
// when supplied; never infer guest policies or logistics.
export const wedding = {
  slug: "oliver-and-precious",
  title: "Oliver & Precious",
  openingCaption: "Together with our families",
  openingDate: "03.18.27",
  invitationMessage: "We invite you to join in the celebration of our marriage",
  invitationVerse: {
    text: "He has made everything beautiful in its time.",
    reference: "Ecclesiastes 3:11",
  },
  bride: "Precious Josiebel Duane Lyn M. Tangunan",
  groom: "Oliver E. Bartolome",
  brideShort: "Precious",
  groomShort: "Oliver",
  date: "18 March 2027",
  dateISO: "2027-03-18",
  ceremonyTime: "3:00 PM",
  // Thursday, 18 March 2027 at 3:00 PM in Philippine time (UTC+08:00).
  ceremonyISO: "2027-03-18T15:00:00+08:00",
  ceremony: {
    name: "Cove Garden",
    address: "Cagayan de Oro",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Cove+Garden+Cagayan+de+Oro",
    mapEmbedUrl: null as string | null,
  },
  reception: {
    name: "Cove Garden (Talisay Pavillion)",
    introduction: "Reception to follow at",
    time: "7:00 PM",
    address: "Cagayan de Oro",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Cove+Garden+Talisay+Pavillion+Cagayan+de+Oro",
    mapEmbedUrl: null as string | null,
  },
  // Sample requested by the owner; replace with the couple's confirmed story.
  storyIsSample: true,
  story: [
    "Our story began with a simple hello. Little did we know that one conversation would lead to so many more, and that an ordinary moment would become the beginning of something beautiful.",
    "Through shared laughter, long conversations, and the little moments in between, we found a friendship that slowly grew into love. We learned that the sweetest part of life was not always the big adventures, but having each other beside us through every season.",
    "Now, as we prepare to say ‘I do,’ we look forward to a lifetime of choosing each other, building a home filled with kindness, and making new memories together. With grateful hearts, we invite you to be part of the next chapter of our love story.",
  ].join("\n\n"),
  storyPhotos: [] as Photo[],
  galleryPhotos: [] as Photo[],
  hashtag: null as string | null,
  music: null as { src: string | null; title: string; artist: string } | null,
  rsvpDeadline: "February 18, 2027" as string | null,
  contact: null as { name: string; href: string; label: string } | null,
  // Enable only after the owner provisions this event and its guest list.
  rsvpEnabled: false,
  // Browser-only sample flow; never mounts the live RSVP hooks.
  rsvpPreviewEnabled: true,
  rsvpQuestions: [] as { id: string; question: string; placeholder: string; type: "text" }[],
  gifts: {
    message:
      "Your presence is a gift in itself.\nShould you wish to give, a financial contribution toward our future together would be deeply appreciated.",
    registryMessage: "A gift QR code will be shared here soon.",
    registryUrl: null as string | null,
    registryQr: null as string | null,
  },
  thankYou: {
    title: "Thank you!",
    introduction: "We are so grateful for your love, support, and the many ways you have been part of our journey.",
    giftMessage: "If you feel called to give a little something, a contribution to our future would mean so much.",
    qrInstruction: "Scan this QR to send a gift.",
    closingMessage: "We look forward to sharing this special occasion with you.",
    signOff: "With Love,",
  },
};

export const attireDetails = {
  title: "The Finer Details",
  subtitle: "Attire Guide",
  introduction: "We look forward to celebrating in style with our loved ones. We invite you to dress in accordance with our wedding palette.",
  groups: [
    {
      id: "guests-and-sponsors",
      title: "For Guests & Principal Sponsors",
      formality: "Formal",
      womenLabel: "For Women",
      menLabel: "For Men",
      women: "Pastel shades with Filipiñiana touches",
      men: "Classic beige barong with black trousers",
      imageAlt: "Formal wedding attire for guests and principal sponsors: pastel blush and sage Filipiniana gowns, beige barong with black pants, and matching palette swatches",
    },
  ],
};

export const timeline = [
  { time: "2:30 PM", title: "Guest Arrival" },
  { time: "3:00 PM", title: "Wedding Ceremony" },
  { time: "5:00 PM", title: "Refreshments & Cocktail Hour" },
  { time: "7:00 PM", title: "Reception" },
];
