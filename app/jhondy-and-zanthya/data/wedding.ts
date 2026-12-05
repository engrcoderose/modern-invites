export const wedding = {
  title: "Jhondy & Zanthya Jarnielle",
  groom: "Jhondy S. Ade",
  bride: "Zanthya Jarnielle V. Llemit",
  date: "2027-01-18T14:00:00+08:00",
  dateDisplay: "January 18, 2027",
  day: "Monday",
  deadline: "December 31, 2026",
  hashtag: "#athouZANreasonstoloveJHONDY",
  // Configure the real event only after the user creates its admin record.
  rsvp: { mode: "preview" as const, eventSlug: null },
};

export const venues = [
  {
    title: "The ceremony",
    name: "Inahan sa Kanunay’ng Panabang Parish",
    description: "Our Lady of Perpetual Help",
    address: "Suaybaguio, Magugpo North, Tagum City, Davao del Norte",
    time: "2:00 PM",
    mapsQuery: "Inahan sa Kanunay'ng Panabang Parish Suaybaguio Magugpo North Tagum City",
  },
  {
    title: "The celebration",
    name: "Nenita Events Place",
    description: "Wedding reception",
    address: "Purok 3, Gemini Street, Apokon Road, Tagum City, Davao del Norte",
    time: "Time to be confirmed",
    mapsQuery: "Nenita Events Place Gemini Street Apokon Road Tagum City",
  },
] as const;

export const families = [
  { role: "Parents of the groom", names: ["Leopoldo T. Ade", "Alicia P. Ade"], inMemory: "Leopoldo T. Ade" },
  // LLEMT is preserved exactly as supplied; confirm before publication.
  { role: "Parents of the bride", names: ["Arnel C. Llemt", "Josephine V. Llemit"], inMemory: null },
] as const;

export const palette = [
  { name: "Champagne", color: "#e8c7a6" },
  { name: "Ivory", color: "#f8eee3" },
  { name: "Blush pink", color: "#efb1b1" },
  { name: "Dusty rose", color: "#c88a86" },
  { name: "Vintage mauve", color: "#9b6c79" },
  { name: "Rose gold", color: "#bd825a" },
] as const;

export const questions = [
  { question: "When should I RSVP?", answer: `Kindly reply on or before ${wedding.deadline}. The RSVP form on this draft is a preview; replies are not sent or saved.` },
  { question: "What should I wear?", answer: "Please wear formal or semi-formal attire. Kindly avoid shorts, sando or sleeveless shirts, and tsinelas or flip-flops." },
  { question: "Where will the wedding take place?", answer: "The ceremony begins at 2:00 PM at Inahan sa Kanunay’ng Panabang Parish in Tagum City. The reception is at Nenita Events Place. Use the map links above to plan your journey; the reception time will be confirmed." },
] as const;
