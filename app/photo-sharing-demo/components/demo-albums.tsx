"use client";
import { useId, useRef, useState } from "react";
import { FolderHeart, Plus } from "lucide-react";
import type { DemoAlbum, DemoMedia } from "../types";
import styles from "../styles/demo.module.css";

export function DemoAlbumPicker({ albums, value, onChange, onCreate, disabled }: {
  albums: DemoAlbum[]; value: string | null; onChange: (id: string | null) => void;
  onCreate: (name: string) => DemoAlbum; disabled: boolean;
}) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  function close() { setAdding(false); setName(""); setError(""); requestAnimationFrame(() => button.current?.focus()); }
  function create() {
    try { const album = onCreate(name); onChange(album.id); close(); }
    catch (error) { setError(error instanceof Error ? error.message : "Choose an album name."); }
  }
  return <div className="mt-4">
    <label htmlFor={id} className={`${styles.muted} text-xs tracking-wide`}>Add to album (optional)</label>
    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
      <select id={id} disabled={disabled} value={value ?? ""} onChange={event => onChange(event.target.value || null)} className={`${styles.input} min-h-11 min-w-0 flex-1 px-3 text-sm`}>
        <option value="">No album · General</option>{albums.map(album => <option key={album.id} value={album.id}>{album.name}</option>)}
      </select>
      <button ref={button} type="button" disabled={disabled} aria-expanded={adding} onClick={() => setAdding(current => !current)} className={`${styles.secondary} inline-flex min-h-11 items-center justify-center gap-2 px-4 text-xs`}><Plus aria-hidden="true" className="size-4" />New album</button>
    </div>
    {adding && <div className="mt-4 space-y-3">
      <label htmlFor={`${id}-new`} className="block text-sm">Album name</label>
      <input id={`${id}-new`} maxLength={60} value={name} onChange={event => setName(event.target.value)} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); create(); } if (event.key === "Escape") close(); }} placeholder="For example, After-party" className={`${styles.input} min-h-11 w-full px-3 text-sm`} />
      <div className="flex gap-2"><button type="button" disabled={!name.trim()} onClick={create} className={`${styles.primary} min-h-11 px-4 text-xs`}>Create demo album</button><button type="button" onClick={close} className={`${styles.secondary} min-h-11 px-4 text-xs`}>Cancel</button></div>
      {error && <p role="alert" className={`${styles.error} p-3 text-sm`}>{error}</p>}
    </div>}
  </div>;
}

export function DemoAlbums({ albums, media, onOpen }: { albums: DemoAlbum[]; media: DemoMedia[]; onOpen: (album: DemoAlbum) => void }) {
  return <section aria-label="Demo albums">
    <h2 className={`${styles.heading} text-2xl`}>Albums</h2>
    <p className={`${styles.muted} mt-2 text-sm leading-6`}>Little collections from the celebration. Try creating one from the Upload tab.</p>
    <ul className="mt-5 grid gap-4 sm:grid-cols-2">{albums.map(album => <li key={album.id}>
      <button type="button" onClick={() => onOpen(album)} className={`${styles.panel} flex min-h-28 w-full items-center gap-4 p-5 text-left`}>
        <FolderHeart aria-hidden="true" className="size-7 shrink-0" strokeWidth={1.25} />
        <span className="min-w-0"><span className={`${styles.heading} block break-words text-xl`}>{album.name}</span><span className={`${styles.muted} mt-1 block text-xs`}>{media.filter(item => item.albumId === album.id).length} memories</span></span>
      </button>
    </li>)}</ul>
  </section>;
}
