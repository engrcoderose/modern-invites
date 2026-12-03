"use client";

import { useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { rsvpPreview } from "../data/rsvp-preview";
import { RsvpPreviewReply } from "./rsvp-preview-reply";
import { searchInputClass } from "./rsvp-form-styles";

export default function RsvpPreview() {
  const [fullName, setFullName] = useState("");
  const [matchedName, setMatchedName] = useState("");
  const [error, setError] = useState("");
  const [replyOpen, setReplyOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const matchButton = useRef<HTMLButtonElement>(null);

  return (
    <div className="mt-7 space-y-6">
      <form className="space-y-6" onSubmit={(event) => {
        event.preventDefault();
        const normalized = fullName.trim().replace(/\s+/g, " ").toLowerCase();
        const match = rsvpPreview.guests.find((name) => name.toLowerCase() === normalized);
        setMatchedName(match || "");
        setError(match ? "" : "This preview uses sample guests only. Try Alex Reyes or Jamie Reyes.");
      }}>
        <label className="block text-center text-xs leading-relaxed">
          Please write your full name
          <input required type="text" autoComplete="off" placeholder="Your full name" minLength={3} maxLength={150} value={fullName} aria-describedby={`op-preview-notice${error ? " op-preview-error" : ""}`} aria-invalid={!!error} onChange={(event) => {
            setFullName(event.target.value);
            setMatchedName("");
            setError("");
          }} className={searchInputClass} />
        </label>
        {error && <p id="op-preview-error" role="alert" className="text-sm leading-relaxed text-[#803c32]">{error}</p>}
        <button type="submit" className="op-button op-button-solid flex min-h-14 w-full items-center justify-center gap-3 px-4 py-4 text-center">
          Find my invitation <Search className="shrink-0" size={16} aria-hidden="true" />
        </button>
      </form>
      <p id="op-preview-notice" className="text-xs leading-relaxed">{rsvpPreview.notice}</p>
      {matchedName && (
        <div className="space-y-3 border-t border-[#bfb59a66] pt-4">
          <p role="status" className="text-xs">Sample invitation found. Select it to preview your reply.</p>
          <button ref={matchButton} type="button" className="w-full border border-[#bfb59a] p-4 text-left hover:bg-[#b8bb9666]" onClick={() => {
            setReplyOpen(true);
            dialog.current?.showModal();
          }}>
            <span className="flex items-center justify-between gap-3 text-sm font-semibold">{rsvpPreview.householdName}<ArrowRight size={15} aria-hidden="true" /></span>
            <span className="mt-2 block text-xs">Matched: {matchedName}</span>
            <span className="mt-3 block text-[10px]">Maximum {rsvpPreview.guests.length} guests · Awaiting sample reply</span>
          </button>
        </div>
      )}
      <dialog ref={dialog} className="op-dialog overflow-y-auto overscroll-contain" aria-labelledby="op-preview-dialog-title" aria-describedby="op-preview-dialog-notice" onKeyDown={(event) => event.stopPropagation()} onPointerDown={(event) => event.stopPropagation()} onClose={() => {
        setReplyOpen(false);
        matchButton.current?.focus({ preventScroll: true });
      }}>
        <button type="button" autoFocus className="absolute right-3 top-3 p-3" aria-label="Close RSVP preview" onClick={() => dialog.current?.close()}><X size={21} /></button>
        <h2 id="op-preview-dialog-title" className="op-heading">RSVP</h2>
        <p id="op-preview-dialog-notice" className="text-xs leading-relaxed">Preview only · No replies are sent or saved.</p>
        {replyOpen && <RsvpPreviewReply onBack={() => dialog.current?.close()} />}
      </dialog>
    </div>
  );
}
