"use client";
import Image from "next/image";
import { useState } from "react";
import { Download, ImageIcon, RefreshCw } from "lucide-react";
import { demoDownloadName } from "../lib/downloads";
import type { DemoAlbum, DemoMedia } from "../types";
import styles from "../styles/demo.module.css";

export function DemoGallery({ media, album }: { media: DemoMedia[]; album: DemoAlbum | null }) {
  const [message, setMessage] = useState("");
  const items = album ? media.filter(item => item.albumId === album.id) : media;
  return <section aria-label="Demo photo and video gallery">
    <div className={`${styles.panel} flex flex-wrap items-center justify-between gap-3 px-5 py-4`}>
      <div><h2 className={`${styles.heading} break-words text-xl`}>{album?.name || "All memories"}</h2><p className={`${styles.muted} mt-1 text-xs`}>{items.length} demo memories</p></div>
      <button type="button" onClick={() => setMessage("Your demo gallery is up to date. Files are kept only in this browser until refresh.")} className={`${styles.secondary} inline-flex min-h-11 items-center gap-2 px-3 text-xs`}><RefreshCw aria-hidden="true" className="size-3" />Refresh preview</button>
    </div>
    <p role="status" className={`${styles.muted} my-4 text-xs leading-6`}>{message || "Download a photo or video to keep it. Files you add are visible only in your current browser session."}</p>
    {!items.length && <div className={`${styles.panel} px-5 py-12 text-center`}><ImageIcon aria-hidden="true" className="mx-auto size-7" strokeWidth={1.25} /><h3 className={`${styles.heading} mt-4 text-xl`}>The first memory is still to come</h3><p className={`${styles.muted} mt-2 text-sm`}>Try adding a sample photo from the Upload tab.</p></div>}
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">{items.map(item => <li key={item.id} className={`${styles.tile} min-w-0`}>
      <div className="relative overflow-hidden rounded-t-[9px]">
      {item.kind === "video" ? <div className="aspect-square"><video controls playsInline preload="none" src={item.url} aria-label={item.name} className="h-full w-full object-cover" /></div> : <a href={item.url || item.image?.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.name}`} className="relative block aspect-square">
        {item.image ? <Image src={item.image} alt={item.name} fill sizes="(min-width: 768px) 138px, (min-width: 640px) calc((100vw - 84px) / 4), calc((100vw - 44px) / 2)" className="object-cover" />
          : /\.(heic|heif)$/i.test(item.name) ? <span className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center text-xs"><ImageIcon aria-hidden="true" className="size-6" />HEIC / HEIF<br />Open on a compatible device</span>
            // Local object URLs never leave the browser and cannot use next/image.
            // eslint-disable-next-line @next/next/no-img-element
            : <img src={item.url} alt={item.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
      </a>}
      <p className={`${styles.caption} pointer-events-none absolute inset-x-0 bottom-0 truncate px-2 pb-2 pt-6 text-xs`}>{item.contributor}</p>
      </div>
      {(item.url || item.image) && <a href={item.url || item.image?.src} download={demoDownloadName(item)} aria-label={`Download ${item.name}`} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-b-[9px] bg-white px-2 py-3 text-xs font-medium text-brand-700 hover:bg-brand-50"><Download aria-hidden="true" className="size-4 shrink-0" />Download</a>}
    </li>)}</ul>
  </section>;
}
