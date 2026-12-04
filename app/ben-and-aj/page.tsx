import type { Metadata } from "next";
import Invitation from "./components/Invitation";
import { wedding } from "./data/wedding";
import "./styles/wedding.css";

export const metadata: Metadata = {
  title: `${wedding.title} | ${wedding.dateDisplay}`,
  description: `Together with our families, join Ben and AJ as they celebrate their wedding on ${wedding.dateDisplay}. Explore the invitation, wedding details, and RSVP information.`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitation />;
}
