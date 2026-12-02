import type { Metadata } from "next";
import localFont from "next/font/local";
import Invitation from "./components/Invitation";

const serif = localFont({ src: "../../public/leslie-and-serj/fonts/instrument-serif.ttf", variable: "--font-bg-serif", display: "swap" });
const script = localFont({ src: "../../public/leslie-and-serj/fonts/imperial-script.ttf", variable: "--font-bg-script", display: "swap" });

export const metadata: Metadata = {
  title: "Bernie & Glenna | January 10, 2027",
  description: "A passport to forever. Celebrate Bernie and Glenna’s wedding on January 10, 2027 in Abuyog, Leyte.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Bernie & Glenna | A passport to forever",
    description: "January 10, 2027 · Abuyog, Leyte. You’re invited to celebrate with us.",
    type: "website",
  },
};

export default function Page() {
  return <div className={`${serif.variable} ${script.variable}`}><Invitation /></div>;
}
