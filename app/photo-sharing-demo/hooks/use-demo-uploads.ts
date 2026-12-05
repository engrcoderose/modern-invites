"use client";
import { useEffect, useRef, useState } from "react";
import { DEMO_PHOTOS } from "../data/demo";
import { demoMime, describeFile, waitForDemoStep } from "../lib/files";
import type { DemoMedia, DemoSelection } from "../types";

export function useDemoUploads(onShared: (media: DemoMedia) => void) {
  const [queue, setQueue] = useState<DemoSelection[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const active = useRef<AbortController | null>(null);
  const mounted = useRef(true);
  const urls = useRef<string[]>([]);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; active.current?.abort(); urls.current.forEach(url => URL.revokeObjectURL(url)); };
  }, []);

  function patch(id: string, changes: Partial<DemoSelection>) {
    if (mounted.current) setQueue(items => items.map(item => item.id === id ? { ...item, ...changes } : item));
  }
  function select(files: File[]) {
    const accepted: DemoSelection[] = [];
    const errors: string[] = [];
    for (const file of files) {
      try { accepted.push(describeFile(file)); }
      catch (error) { errors.push(`${file.name}: ${error instanceof Error ? error.message : "Unsupported file."}`); }
    }
    setQueue(items => [...items, ...accepted]); setError(errors.join(" ")); setNotice("");
  }
  function sample() {
    const photo = DEMO_PHOTOS[0];
    setQueue(items => [...items, { id: crypto.randomUUID(), name: "Your sample moment.jpg", kind: "photo", bytes: photo.bytes, image: photo.image, status: "ready", progress: 0 }]);
    setError(""); setNotice("");
  }
  async function start(guestName: string, albumId: string | null) {
    if (active.current) return;
    const controller = new AbortController(); active.current = controller; setBusy(true); setNotice("");
    let added = 0;
    try {
      for (const item of queue.filter(item => item.status !== "done")) {
        if (controller.signal.aborted) break;
        patch(item.id, { status: "adding", progress: 0 });
        try {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          for (const progress of [25, 65, 100]) {
            if (reduced) { if (controller.signal.aborted) throw new DOMException("Paused", "AbortError"); }
            else await waitForDemoStep(controller.signal);
            patch(item.id, { progress });
          }
          const url = item.file ? URL.createObjectURL(new Blob([item.file], { type: demoMime(item.name) })) : undefined;
          if (url) urls.current.push(url);
          onShared({ id: item.id, name: item.name, kind: item.kind, bytes: item.bytes, image: item.image, url, contributor: guestName.trim() || "You (demo)", contributorId: "demo-you", albumId });
          patch(item.id, { status: "done", progress: 100 }); added++;
        } catch { patch(item.id, { status: "paused" }); }
      }
    } finally {
      active.current = null;
      if (mounted.current) {
        setBusy(false);
        setNotice(added ? `${added} ${added === 1 ? "file added" : "files added"} to your demo gallery. Nothing was uploaded or saved.` : "Demo paused. You can continue when you’re ready.");
      }
    }
  }
  function reset() {
    active.current?.abort(); urls.current.forEach(url => URL.revokeObjectURL(url)); urls.current = [];
    setQueue([]); setError(""); setNotice("");
  }
  return {
    queue, busy, error, notice, select, sample, start, reset,
    pause: () => active.current?.abort(),
    clear: () => { setQueue([]); setError(""); setNotice(""); },
    remove: (id: string) => setQueue(items => items.filter(item => item.id !== id)),
  };
}
export type DemoUploads = ReturnType<typeof useDemoUploads>;
