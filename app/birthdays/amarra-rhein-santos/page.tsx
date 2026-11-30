import type { Metadata } from "next";
import Invitation from "../../../birthdays/amarra-rhein-santos/components/Invitation";

const invitationUrl = "https://www.moderninvites.com/birthdays/amarra-rhein-santos";
const title = "Amarra Rhein turns five | Birthday invitation";
const description = "Join us for Ash Reyden’s christening and Amarra Rhein Santos’s fifth birthday celebration on December 6, 2026. Christening: 11:00 AM. Lunch: 1:00–2:00 PM. Birthday celebration: 2:00 PM at Chito’s Resort and Swimming Pool, Sta. Cruz, Mexico.";
const previewImage = {
  url: `${invitationUrl}/opengraph-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Amarra Rhein’s pink opening invitation with a ribbon bow and December 06, 2026 date",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: invitationUrl },
  openGraph: { type: "website", url: invitationUrl, title, description, siteName: "Modern Invites", locale: "en_PH", images: [previewImage] },
  twitter: { card: "summary_large_image", title, description, images: [previewImage] },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitation />;
}
