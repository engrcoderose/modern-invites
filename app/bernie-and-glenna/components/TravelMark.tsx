import { Globe2, Plane } from "lucide-react";
import styles from "../styles/wedding.module.css";

export function TravelMark({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`${styles.travelMark} ${className} relative flex items-center justify-center`}><Globe2 size={68} strokeWidth={0.65} /><Plane size={29} strokeWidth={1} className="absolute -right-2 top-1 -rotate-12" /></div>;
}

export function RouteLine() {
  return <div className="flex items-center justify-between gap-4" aria-label="Australia to the Philippines"><span>Australia</span><span aria-hidden="true" className={`${styles.routeLine} relative flex flex-1 justify-center`}><Plane size={21} strokeWidth={1} /></span><span>Philippines</span></div>;
}
