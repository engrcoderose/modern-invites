import type { Metadata } from "next";
import localFont from "next/font/local";
import { getInvitationUrl } from "@/lib/invitation-url";
import Invitation from "./components/Invitation";
import openingPreview from "./assets/sharing/opening-passport.jpg";

const serif = localFont({ src: "../../public/leslie-and-serj/fonts/instrument-serif.ttf", variable: "--font-bg-serif", display: "swap" });
const script = localFont({ src: "../../public/leslie-and-serj/fonts/imperial-script.ttf", variable: "--font-bg-script", display: "swap" });

const previewImage = {
  url: openingPreview.src,
  width: openingPreview.width,
  height: openingPreview.height,
  type: "image/jpeg",
  alt: "Bernie and Glenna’s sage wedding passport opening screen, dated 10 January 2027",
};

export const metadata: Metadata = {
  metadataBase: new URL(getInvitationUrl("bernie-and-glenna")),
  alternates: { canonical: "/" },
  title: "Bernie & Glenna | January 10, 2027",
  description: "A passport to forever. Celebrate Bernie and Glenna’s wedding on January 10, 2027 in Abuyog, Leyte.",
  robots: { index: false, follow: false },
  openGraph: {
    url: "/",
    title: "Bernie & Glenna | A passport to forever",
    description: "January 10, 2027 · Abuyog, Leyte. You’re invited to celebrate with us.",
    type: "website",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bernie & Glenna | A passport to forever",
    description: "January 10, 2027 · Abuyog, Leyte. You’re invited to celebrate with us.",
    images: [previewImage],
  },
};

export default function Page() {
  return <div className={`${serif.variable} ${script.variable}`}><Invitation /></div>;
}
