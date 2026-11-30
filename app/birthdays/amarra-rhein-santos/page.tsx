import type { Metadata } from "next";
import Invitation from "../../../birthdays/amarra-rhein-santos/components/Invitation";

export const metadata: Metadata = {
  title: "Amarra Rhein turns five | Birthday invitation",
  description: "Celebrate Amarra Rhein Santos’s fifth birthday on December 6, 2026 at Chito’s Resort and Swimming Pool, Sta. Cruz, Mexico. Lunch: 1:00–2:00 PM. Birthday celebration: 2:00 PM.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Invitation />;
}
