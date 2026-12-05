"use client";
import { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { DEMO_ALBUMS, DEMO_EVENT, DEMO_PHOTOS } from "../data/demo";
import { useDemoUploads } from "../hooks/use-demo-uploads";
import type { DemoAlbum, DemoMedia } from "../types";
import { DemoAlbums } from "./demo-albums";
import { DemoGallery } from "./demo-gallery";
import { DemoTabs, type DemoTab } from "./demo-tabs";
import { DemoUploader } from "./demo-uploader";
import styles from "../styles/demo.module.css";

export function PhotoSharingDemo({ withAlbums }: { withAlbums: boolean }) {
  const initialMedia = () => DEMO_PHOTOS.map(item => ({ ...item, albumId: withAlbums ? item.albumId : null }));
  const [media, setMedia] = useState<DemoMedia[]>(initialMedia);
  const [albums, setAlbums] = useState<DemoAlbum[]>(withAlbums ? [...DEMO_ALBUMS] : []);
  const [tab, setTab] = useState<DemoTab>("upload");
  const [selected, setSelected] = useState<DemoAlbum | null>(null);
  const [resetVersion, setResetVersion] = useState(0);
  const uploads = useDemoUploads(item => setMedia(current => [...current, item]));
  function createAlbum(name: string) {
    const clean = name.trim();
    if (!clean || clean.length > 60 || /[\x00-\x1f]/.test(clean)) throw new Error("Enter an album name of up to 60 characters.");
    const existing = albums.find(album => album.name.toLowerCase() === clean.toLowerCase());
    if (existing) return existing;
    const album = { id: crypto.randomUUID(), name: clean };
    setAlbums(current => [...current, album]); return album;
  }
  function changeTab(next: DemoTab) { setTab(next); if (next === "gallery") setSelected(null); }
  function openAlbum(album: DemoAlbum) {
    setSelected(album); setTab("gallery");
    requestAnimationFrame(() => document.getElementById("demo-tab-gallery")?.focus());
  }
  function reset() {
    uploads.reset(); setMedia(initialMedia()); setAlbums(withAlbums ? [...DEMO_ALBUMS] : []);
    setSelected(null); setTab("upload"); setResetVersion(value => value + 1);
  }
  const stats = [
    { label: "Photos", value: media.filter(item => item.kind === "photo").length },
    { label: "Videos", value: media.filter(item => item.kind === "video").length },
    { label: "Contributors", value: new Set(media.map(item => item.contributorId)).size },
    ...(withAlbums ? [{ label: "Albums", value: albums.length }] : []),
  ];
  return <main className={`${styles.page} min-h-screen px-4 py-6 sm:px-6 sm:py-10`}>
    <div className="mx-auto max-w-[732px]">
      <aside aria-label="Demo information" className={`${styles.demoNotice} mb-7 rounded-xl px-4 py-3 text-center text-xs leading-6`}><strong>Interactive demo</strong> · Sample celebration. Files stay in your browser and disappear on refresh.</aside>
      <header className="text-center">
        <Sparkles aria-hidden="true" className="mx-auto mb-5 size-5 opacity-60" strokeWidth={1} />
        <h1 className={`${styles.title} text-4xl leading-tight sm:text-5xl`}>{DEMO_EVENT.names}</h1>
        <p className={`${styles.heading} ${styles.muted} mt-3 text-base italic`}>{DEMO_EVENT.subtitle}</p>
        <p className={`${styles.muted} mt-3 text-xs tracking-[0.15em]`}>{DEMO_EVENT.date}</p>
        <div aria-hidden="true" className={`${styles.rule} mx-auto my-8 h-px w-full`} />
        <p className={`${styles.muted} text-xs leading-6`}>No guest login · Photo & video sharing</p>
      </header>
      <dl aria-label="Demo collection totals" className={`mt-6 grid gap-3 ${withAlbums ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
        {stats.map(stat => <div key={stat.label} className={`${styles.stat} flex min-w-0 flex-col px-2 py-4 text-center`}><dt className={`${styles.muted} mt-1 text-xs`}>{stat.label}</dt><dd className={`${styles.number} order-first text-2xl`}>{stat.value}</dd></div>)}
      </dl>
      <DemoTabs value={tab} withAlbums={withAlbums} onChange={changeTab} />
      <div role="tabpanel" id="demo-panel-upload" aria-labelledby="demo-tab-upload" hidden={tab !== "upload"}>
        <DemoUploader key={resetVersion} uploads={uploads} albums={albums} withAlbums={withAlbums} onCreate={createAlbum} />
      </div>
      {tab === "gallery" && <div role="tabpanel" id="demo-panel-gallery" aria-labelledby="demo-tab-gallery">{selected && <button type="button" onClick={() => setSelected(null)} className={`${styles.secondary} mb-4 min-h-11 px-4 text-xs`}>Show all memories</button>}<DemoGallery media={media} album={selected} /></div>}
      {tab === "albums" && withAlbums && <div role="tabpanel" id="demo-panel-albums" aria-labelledby="demo-tab-albums"><DemoAlbums albums={albums} media={media} onOpen={openAlbum} /></div>}
      <footer className={`${styles.muted} mt-7 text-center text-xs leading-6`}>
        <button type="button" disabled={uploads.busy} onClick={reset} className="inline-flex min-h-11 items-center gap-2 px-3 underline underline-offset-4 disabled:opacity-50"><RotateCcw aria-hidden="true" className="size-3" />Reset demo</button>
        <p>Made for a preview, not real event submissions.<br />Photo sharing by Modern Invites</p>
      </footer>
    </div>
  </main>;
}
