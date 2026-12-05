import type { Metadata } from "next";
import Invitation from "./components/Invitation";
import { wedding } from "./data/wedding";
import "./styles/wedding.css";

export const metadata: Metadata = {
  title: `${wedding.title} | ${wedding.dateDisplay}`,
  description: "Together with their families, Jhondy and Zanthya Jarnielle invite you to celebrate their wedding on January 18, 2027 in Tagum City.",
  robots: { index: false, follow: false },
};

export default function Page() { return <Invitation />; }
