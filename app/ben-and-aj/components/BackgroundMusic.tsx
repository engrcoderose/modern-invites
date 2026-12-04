"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Pause, Play } from "lucide-react";
import { pending } from "../data/wedding";

type PlaybackStatus = "paused" | "loading" | "playing" | "failed";
export type BackgroundMusicHandle = { play: () => Promise<void> };

export default function BackgroundMusic({ ref, visible }: { ref?: Ref<BackgroundMusicHandle>; visible: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const starting = useRef(false);
  const [status, setStatus] = useState<PlaybackStatus>("paused");
  const active = status === "playing" || status === "loading";

  useEffect(() => {
    const player = audio.current;
    if (player) player.volume = 0.4;
    return () => player?.pause();
  }, []);

  const play = useCallback(async () => {
    const player = audio.current;
    if (!player || !player.paused || starting.current) return;
    starting.current = true;
    setStatus("loading");
    try {
      if (player.error) player.load();
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setStatus("failed");
    } finally {
      starting.current = false;
    }
  }, []);

  useImperativeHandle(ref, () => ({ play }), [play]);

  return <>
    <audio ref={audio} src={pending.music.src} loop preload="none"
      onPlay={() => setStatus("loading")} onPlaying={() => setStatus("playing")}
      onPause={() => setStatus("paused")} onError={() => setStatus("failed")} />
    {visible && <div role="group" aria-label="Wedding music" data-music-status={status}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 sm:right-6">
      <button type="button" aria-pressed={active} aria-label={active ? "Pause background music" : "Play background music"}
        title={`${pending.music.title} · ${pending.music.artist}`}
        onClick={() => { if (active) audio.current?.pause(); else void play(); }}
        className="grid size-12 place-items-center rounded-full border border-[rgb(var(--ba-gold))] bg-[rgb(var(--ba-chocolate))] text-[rgb(var(--ba-ivory))] shadow-lg transition-colors hover:bg-[rgb(var(--ba-olive-deep))] motion-reduce:transition-none">
        {active ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
      <p role="status" className={status === "failed" ? "absolute bottom-full right-0 mb-3 w-56 rounded-lg border border-[rgb(var(--ba-line))] bg-[rgb(var(--ba-paper))] p-3 text-xs leading-6 text-[rgb(var(--ba-ink))]" : "sr-only"}>
        {status === "failed" ? "Music couldn’t start. Tap play to try again." : status === "loading" ? "Loading our song." : status === "playing" ? "Music playing." : "Music paused."}
      </p>
    </div>}
  </>;
}
