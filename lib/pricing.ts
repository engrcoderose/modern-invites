export type PackageId = "classic" | "signature" | "luxury";

export type PricingPackage = {
  id: PackageId;
  name: string;
  tagline: string;
  description: string;
  price: string;
  features: string[];
  featureNotes?: Record<string, string>;
  featured?: boolean;
  bestFor: string;
  highlight: string;
};

export type ModularFeature = {
  name: string;
  description: string;
  note?: string;
  price: string;
  category: "design" | "guests";
};

export const DIGITAL_INVITATION_SERVICES: Pick<ModularFeature, "name" | "price">[] = [
  { name: "Ninong & Ninang video invitations", price: "299" },
  { name: "Digital invitation with full details, QR maps & RSVP", price: "450" },
  { name: "Invitation layout", price: "350+" },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "classic",
    name: "Classic",
    tagline: "Everything you need to get started",
    description:
      "The essentials for a polished, shareable celebration website.",
    price: "799",
    bestFor: "Simple, polished celebrations",
    highlight: "Essential event details",
    featureNotes: { "RSVP (No Restriction)": "Anyone can submit" },
    features: [
      "Image Opening Screen",
      "Maximum 5 Photos",
      "Event Details Section (Date, Time, Place, Venue)",
      "Countdown Timer",
      "Dress Code Section",
      "Program / Entourage Section",
      "Event Hashtag Section",
      "RSVP (No Restriction)",
      "Mobile-Friendly Design",
      "Shareable via Messenger, Facebook & QR Code",
      "1 Revision Round",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    tagline: "The most loved package for couples",
    description:
      "A richer, story-led invitation with immersive details and interactions.",
    price: "1,499",
    featured: true,
    bestFor: "Story-rich weddings and events",
    highlight: "Music, maps, and premium motion",
    features: [
      "Everything in Classic plus:",
      "Animated Envelope Opening Screen",
      "Custom Design Theme",
      "Story / About Us Section",
      "Event Timeline",
      "Google Maps Integration",
      "Photo Gallery (2 Sections)",
      "Maximum 30 Photos",
      "1 Background Music",
      "RSVP (with Restrictions) + Client Portal",
      "Premium Animations & Effects",
      "Smooth Scroll Experience",
      "3 Revision Rounds",
    ],
  },
  {
    id: "luxury",
    name: "Luxury",
    tagline: "A fully bespoke, white-glove experience",
    description:
      "A deeply personalized invitation for celebrations with more to share.",
    price: "3,199",
    bestFor: "Bespoke, detail-rich celebrations",
    highlight: "Custom RSVP, video, and priority support",
    features: [
      "Everything in Signature plus:",
      "Fully Custom Design",
      "Gift Registry Section",
      "Where to Stay / Guest Guide Section",
      "FAQ Section",
      "Prenup Video Integration",
      "Monogram (Logo Only)",
      "Maximum 50 Photos",
      "Up to 4 Background Music",
      "Custom RSVP Questions",
      "RSVP (with Restrictions) + Client Portal + Passcode Protection",
      "Seat Finder with Admin Dashboard",
      "Priority Support",
      "5 Revision Rounds",
    ],
  },
];

export const MODULAR_FEATURES: ModularFeature[] = [
  {
    name: "Monogram (Logo Only)",
    description: "A monogram logo for your invitation",
    price: "150",
    category: "design",
  },
  {
    name: "Photo Gallery Section",
    description: "One curated photo gallery section",
    note: "(with 10 images only)",
    price: "150",
    category: "design",
  },
  {
    name: "Story / About Us",
    description: "A personal story section with photos",
    price: "150",
    category: "design",
  },
  {
    name: "Event Timeline",
    description: "A visual schedule of event moments",
    price: "150",
    category: "design",
  },
  {
    name: "Google Maps",
    description: "Interactive map and venue directions",
    price: "150",
    category: "guests",
  },
  {
    name: "Additional Background Music",
    description: "One selected track with playback control",
    price: "150",
    category: "design",
  },
  {
    name: "Premium Animations",
    description: "Enhanced transitions and visual effects",
    price: "349",
    category: "design",
  },
  {
    name: "Flip / Turning Page Animation",
    description: "A page-turning effect for your invitation",
    price: "400",
    category: "design",
  },
  {
    name: "Change Page Animation",
    description: "Animated transitions between invitation pages",
    price: "250",
    category: "design",
  },
  {
    name: "Animated Envelope",
    description: "An animated envelope opening for your invitation",
    price: "349",
    category: "design",
  },
  {
    name: "Gift Registry / Note",
    description: "Gift preferences, registry links, or a gift note",
    price: "150",
    category: "guests",
  },
  {
    name: "FAQ Section",
    description: "Answers to your guests’ common questions",
    price: "150",
    category: "guests",
  },
  {
    name: "Where to Stay / Guest Guide Section",
    description: "Accommodation suggestions and practical guest information",
    price: "150",
    category: "guests",
  },
  {
    name: "Prenup Video Integration",
    description: "Embed one hosted prenup video",
    price: "249",
    category: "design",
  },
  {
    name: "Custom RSVP Questions",
    description: "Collect details specific to your event",
    price: "249",
    category: "guests",
  },
  {
    name: "RSVP with Person Limit",
    description: "Set a person limit for RSVP responses",
    price: "399",
    category: "guests",
  },
  {
    name: "Seat Finder with Admin Dashboard",
    description: "Let guests look up their table assignment",
    price: "499",
    category: "guests",
  },
  {
    name: "Custom Animated Opening Design",
    description: "A personalized animated opening for your invitation",
    price: "499",
    category: "design",
  },
  {
    name: "Additional Revision Round",
    description: "One extra consolidated design revision",
    price: "250",
    category: "design",
  },
];
