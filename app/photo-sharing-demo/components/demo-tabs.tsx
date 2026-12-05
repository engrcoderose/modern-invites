"use client";
import type { KeyboardEvent } from "react";
import styles from "../styles/demo.module.css";

export type DemoTab = "upload" | "gallery" | "albums";
export function DemoTabs({ value, withAlbums, onChange }: { value: DemoTab; withAlbums: boolean; onChange: (tab: DemoTab) => void }) {
  const tabs: { id: DemoTab; label: string }[] = [
    { id: "upload", label: "Upload" }, { id: "gallery", label: "Gallery" },
    ...(withAlbums ? [{ id: "albums" as const, label: "Albums" }] : []),
  ];
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!offset && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const target = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + offset + tabs.length) % tabs.length;
    onChange(tabs[target].id);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[target]?.focus();
  }
  return <div role="tablist" aria-label="Photo-sharing demo" className={`${styles.tabs} my-6 flex sm:my-7`}>
    {tabs.map((tab, index) => <button key={tab.id} type="button" role="tab" id={`demo-tab-${tab.id}`} aria-selected={value === tab.id} aria-controls={`demo-panel-${tab.id}`} tabIndex={value === tab.id ? 0 : -1} onClick={() => onChange(tab.id)} onKeyDown={event => navigate(event, index)} className={`${styles.tab} min-h-11 min-w-0 flex-1 px-2 py-3 text-xs tracking-wide`}>{tab.label}</button>)}
  </div>;
}
