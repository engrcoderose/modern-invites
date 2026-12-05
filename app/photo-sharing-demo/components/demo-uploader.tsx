"use client";
import { useId, useRef, useState } from "react";
import { Check, Film, ImageIcon, Upload, X } from "lucide-react";
import { FILE_ACCEPT } from "../lib/files";
import type { DemoAlbum } from "../types";
import type { DemoUploads } from "../hooks/use-demo-uploads";
import { DemoAlbumPicker } from "./demo-albums";
import styles from "../styles/demo.module.css";

export function DemoUploader({ uploads, albums, withAlbums, onCreate }: {
  uploads: DemoUploads; albums: DemoAlbum[]; withAlbums: boolean; onCreate: (name: string) => DemoAlbum;
}) {
  const [guestName, setGuestName] = useState("");
  const [albumId, setAlbumId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);
  const id = useId();
  const pending = uploads.queue.filter(item => item.status !== "done").length;
  return <section aria-label="Demo upload" className={`${styles.panel} p-5 sm:p-8`}>
    <h2 className={`${styles.heading} text-xl tracking-wide sm:text-2xl`}>Share your moments</h2>
    <p className={`${styles.muted} mt-1 text-xs leading-6`}>No guest login · Photos & videos welcome</p>
    <label htmlFor={`${id}-name`} className="sr-only">Your name (optional)</label>
    <input id={`${id}-name`} maxLength={80} value={guestName} disabled={uploads.busy} onChange={event => setGuestName(event.target.value)} autoComplete="name" placeholder="Your name (optional)" className={`${styles.input} mt-5 min-h-11 w-full px-4 py-3 text-sm`} />
    {withAlbums && <DemoAlbumPicker albums={albums} value={albumId} onChange={setAlbumId} onCreate={onCreate} disabled={uploads.busy} />}
    <div className="mt-4" onDragEnter={event => { event.preventDefault(); if (!uploads.busy) { depth.current++; setDragging(true); } }} onDragLeave={event => { event.preventDefault(); if (--depth.current <= 0) setDragging(false); }} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); depth.current = 0; setDragging(false); if (!uploads.busy) uploads.select(Array.from(event.dataTransfer.files)); }}>
      <label htmlFor={`${id}-files`} data-dragging={dragging} className={`${styles.drop} relative flex min-h-48 flex-col items-center justify-center gap-5 px-4 py-8 text-center sm:min-h-52`}>
        <input id={`${id}-files`} type="file" multiple accept={FILE_ACCEPT} disabled={uploads.busy} aria-label="Choose demo photos and videos" aria-describedby={`${id}-limits`} onChange={event => { uploads.select(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ""; }} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-wait" />
        <span className={`${styles.uploadIcon} flex size-12 items-center justify-center`}><Upload aria-hidden="true" className="size-6" strokeWidth={1.25} /></span>
        <span className="text-sm"><strong className="font-semibold">Tap to choose</strong> <span className={styles.muted}>or drag & drop here</span></span>
        <span className={`${styles.muted} text-xs leading-6`}>JPG, PNG, HEIC, MP4, MOV & more</span>
      </label>
    </div>
    <p id={`${id}-limits`} className={`${styles.muted} mt-3 text-xs leading-6`}>Photos up to 25 MB · Videos up to 500 MB · Files stay in this browser</p>
    <button type="button" disabled={uploads.busy} onClick={uploads.sample} className="mt-2 min-h-11 text-sm underline underline-offset-4 disabled:opacity-50">Try a sample photo instead</button>
    {uploads.error && <p role="alert" className={`${styles.error} mt-3 break-words p-4 text-sm`}>{uploads.error}</p>}
    {uploads.queue.length > 0 && <ul className="mt-4 divide-y divide-[#dfcfd6]">{uploads.queue.map(item => <li key={item.id} className="flex items-start gap-3 py-4">
      {item.kind === "video" ? <Film aria-hidden="true" className="mt-1 size-4 shrink-0" /> : <ImageIcon aria-hidden="true" className="mt-1 size-4 shrink-0" />}
      <div className="min-w-0 flex-1"><p className="break-all text-sm">{item.name}</p><p className={`${styles.muted} mt-1 text-xs`}>{item.status === "done" ? "Added to demo gallery" : item.status === "adding" ? `Simulating upload · ${item.progress}%` : item.status === "paused" ? "Paused · Ready to continue" : "Ready to try"}</p>{item.status === "adding" && <progress aria-label={`Demo progress for ${item.name}`} value={item.progress} max={100} className={`${styles.progress} mt-2 h-2 w-full`} />}</div>
      {item.status === "done" ? <Check aria-label="Added to demo" className="size-5 shrink-0" /> : <button type="button" disabled={uploads.busy} aria-label={`Remove ${item.name}`} onClick={() => uploads.remove(item.id)} className="flex size-11 shrink-0 items-center justify-center rounded-lg disabled:opacity-40"><X aria-hidden="true" className="size-4" /></button>}
    </li>)}</ul>}
    <div className="mt-5 flex flex-wrap gap-3">
      <button type="button" disabled={!pending || uploads.busy} onClick={() => void uploads.start(guestName, withAlbums ? albumId : null)} className={`${styles.primary} inline-flex min-h-11 items-center gap-2 px-5 py-3 text-xs tracking-wide`}><Upload aria-hidden="true" className="size-4" />{uploads.busy ? "Simulating upload…" : "Add to demo gallery"}</button>
      {uploads.busy ? <button type="button" onClick={uploads.pause} className={`${styles.secondary} min-h-11 px-5 text-xs`}>Pause</button> : <button type="button" disabled={!uploads.queue.length && !uploads.error} onClick={uploads.clear} className={`${styles.secondary} min-h-11 px-5 text-xs`}>Clear</button>}
    </div>
    <p role="status" className={`${styles.muted} mt-4 text-xs leading-6`}>{uploads.notice || "This is an interactive demonstration. Nothing is uploaded, shared with other visitors, or saved after refresh."}</p>
  </section>;
}
