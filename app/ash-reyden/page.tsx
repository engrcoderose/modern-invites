import type { Metadata } from "next";
import Invitation from "./components/Invitation";
import { event } from "./data/event";

export const metadata: Metadata = {
  title: "Ash Reyden | Christening Invitation",
  description: `Join us for Ash Reyden’s christening on December 6, 2026 at 12 noon, St. Michael the Archangel Parish. Reception at ${event.reception}, ${event.receptionAddress}.`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitation />;
}
