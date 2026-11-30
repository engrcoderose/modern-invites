import type { Metadata } from "next";
import Invitation from "./components/Invitation";
import { event } from "./data/event";

const title = "Ash Reyden | Christening Invitation";
const description = `Join us for Ash Reyden’s christening on December 6, 2026 at 12 noon, St. Michael the Archangel Parish. Reception at ${event.reception}, ${event.receptionAddress}.`;
const invitationUrl = "https://www.moderninvites.com/ash-reyden";
const previewImage = {
  url: `${invitationUrl}/opengraph-image.jpg`,
  secureUrl: `${invitationUrl}/opengraph-image.jpg`,
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Ash Reyden’s christening invitation opening cover with watercolor clouds, teddy bear, and rainbow — December 6, 2026",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: invitationUrl },
  openGraph: {
    type: "website",
    url: invitationUrl,
    title,
    description,
    siteName: "Modern Invites",
    locale: "en_PH",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitation />;
}
