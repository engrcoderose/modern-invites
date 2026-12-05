export const wedding = {
  groom: "Ben",
  bride: "AJ",
  title: "Ben & AJ",
  date: "Friday, January 8, 2027",
  dateDisplay: "January 8, 2027",
  dateISO: "2027-01-08",
  entrance: "2:30 PM",
  ceremonyTime: "3:00 PM",
  countdownDate: "2027-01-08T14:30:00+08:00",
  rsvpDeadline: "December 18, 2026",
  rsvpEventSlug: "ben-and-aj",
  ceremony: "Ina ng Laging Saklolo",
  ceremonyLocation: "Tagaytay",
  reception: "Four Hills Villas and Events Place",
};

export const story = [
  "Some love stories begin with a chance encounter, but ours began with a childhood friendship.",
  "Long before we knew what love truly meant, we were already part of each other’s story. What started as simple childhood memories slowly grew into something more beautiful than we could have ever imagined.",
  "Through the years, life led us through different seasons, but somehow, our paths remained connected. And somewhere along the way, the friendship we once shared blossomed into a love we knew we wanted to keep forever.",
  "Nine years of love, laughter, shared dreams, challenges, and countless memories have brought us to this beautiful chapter.",
  "Looking back, we realize that sometimes, the best love stories don’t begin with love at first sight. Sometimes, they begin with friendship, grow with time, and lead us exactly where we’re meant to be.",
  "And now, after nine wonderful years, we’re ready to turn our forever into a promise.",
];

export const program = [
  { time: "2:30 PM", title: "The entrance", description: "Processional march at the church.", icon: "entrance" },
  { time: "3:00 PM", title: "The ceremony", description: "The beginning of our forever.", icon: "ceremony" },
  { time: "5:00 PM", title: "Cocktail hour", description: "A little company, a little celebration.", icon: "cocktails" },
  { time: "6:30 PM", title: "The program", description: "Let the evening unfold.", icon: "program" },
  { time: "7:00 PM", title: "Reception dinner", description: "Gather around the table with us.", icon: "dinner" },
  { time: "9:00 PM", title: "The after party", description: "Stay a little longer. Celebrate a little more.", icon: "party" },
] as const;

export const dressCode = {
  attire: "Formal attire",
  guidance: "Please choose shades of chocolate brown, warm tan, champagne, or ivory for your attire.",
  colors: [
    { name: "Chocolate brown", color: "#69452d" },
    { name: "Warm tan", color: "#c19975" },
    { name: "Champagne", color: "#eed3a6" },
    { name: "Ivory", color: "#f8e8cf" },
  ],
};

export const faqs = [
  { question: "When should I RSVP?", answer: `Please reply on or before ${wedding.rsvpDeadline} so we can prepare for the celebration.` },
  { question: "Are children invited?", answer: "Yes, children are welcome. Please follow the guest names included on your invitation." },
  { question: "Can I bring a plus-one?", answer: "Our celebration is limited to the guests named on your invitation. Thank you for understanding that we cannot accommodate additional plus-ones." },
  { question: "What should I wear?", answer: `Please join us in ${dressCode.attire.toLowerCase()}. ${dressCode.guidance}` },
  { question: "What time should I be at the church?", answer: `Please be ready for the processional at ${wedding.entrance}. The ceremony begins at ${wedding.ceremonyTime}.` },
  { question: "May we take photos?", answer: "Yes, our ceremony is not unplugged. We would love to see the day through your eyes. A photo-sharing link and QR code will follow." },
];

// Supply only confirmed links/assets. Empty values deliberately render no controls.
export const pending = {
  music: { title: "Tahanan (Wedding version)", artist: "El Manu & Jessy Kang", src: "/ben-and-aj/music/tahanan-wedding-7aea2ab1.mp3" },
  photoUploadUrl: "",
  giftNote: "",
  registryUrl: "",
  // Connect only a confirmed, published seat-finder URL.
  seatFinderUrl: "",
};
