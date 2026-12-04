"use client";

import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle, Search } from "lucide-react";

const sampleGuests = ["Alex Reyes", "Jamie Reyes"];
type Attendance = "" | "attending" | "declined";
const fieldClass = "mt-2 w-full border-0 border-b border-[rgb(var(--ba-line))] bg-transparent px-0 py-3 text-base text-[rgb(var(--ba-ink))]";

export default function RsvpPreview() {
  const [name, setName] = useState("");
  const [matched, setMatched] = useState(false);
  const [error, setError] = useState("");
  const [attendance, setAttendance] = useState<Attendance[]>(["", ""]);
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const replyStarted = useRef(false);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { if (matched || complete) heading.current?.focus({ preventScroll: true }); }, [matched, complete]);

  function reset() {
    setMatched(false); setComplete(false); setAttendance(["", ""]); setError(""); replyStarted.current = false;
    requestAnimationFrame(() => searchInput.current?.focus({ preventScroll: true }));
  }

  return <div className="mt-7">
    <p id="ba-preview-notice" className="border-b border-[rgb(var(--ba-line))]/60 pb-4 text-sm leading-7">Draft preview only. Try <strong>Alex Reyes</strong> or <strong>Jamie Reyes</strong>. No RSVPs are sent or saved.</p>
    {complete ? <div role="status" className="py-8 text-center">
      <Check size={32} aria-hidden="true" className="mx-auto text-[rgb(var(--ba-olive))]" />
      <h3 ref={heading} tabIndex={-1} className="ba-display mt-4 text-3xl outline-none">Your sample reply is complete.</h3>
      <p className="mt-4 text-base">{attendance.filter(item => item === "attending").length} attending · {attendance.filter(item => item === "declined").length} unable to attend</p>
      <p className="mt-4 text-sm leading-7">This was a preview. Nothing has been sent to Ben and AJ.</p>
      <button type="button" onClick={reset} className="mt-5 min-h-11 py-3 text-sm underline underline-offset-4">Try the preview again</button>
    </div> : matched ? <form className="mt-6 space-y-6" onSubmit={event => {
      event.preventDefault();
      if (replyStarted.current) return;
      if (attendance.some(value => !value)) { setError("Please choose a response for each sample guest."); return; }
      replyStarted.current = true; setSubmitting(true); setError("");
      timer.current = setTimeout(() => { setSubmitting(false); setComplete(true); }, 450);
    }}>
      <h3 ref={heading} tabIndex={-1} className="ba-display text-3xl outline-none">Reyes household · Sample</h3>
      <p className="text-sm leading-7">Please confirm each invited guest. Additional guests cannot be added.</p>
      {sampleGuests.map((guest, index) => <div key={guest}><label htmlFor={`ba-attendance-${index}`} className="block text-base">{guest}</label><select id={`ba-attendance-${index}`} required disabled={submitting} value={attendance[index]} className={`${fieldClass}`} onChange={event => { const value = event.target.value as Attendance; setAttendance(current => current.map((item, i) => i === index ? value : item)); setError(""); }}><option value="">Choose attendance</option><option value="attending">Joyfully accepts</option><option value="declined">Regretfully declines</option></select></div>)}
      {error && <p role="alert" className="text-sm leading-7 text-[rgb(var(--ba-error))]">{error}</p>}
      <button type="submit" disabled={submitting} className="bg-[rgb(var(--ba-accent))] text-[rgb(var(--ba-ivory))] transition-colors hover:bg-[rgb(var(--ba-accent-dark))] flex min-h-12 w-full items-center justify-center gap-3 px-6 py-4 text-sm disabled:opacity-60">{submitting && <LoaderCircle aria-hidden="true" size={18} className="animate-spin motion-reduce:animate-none" />}{submitting ? "Previewing…" : "Preview my reply"}</button>
      <button type="button" disabled={submitting} onClick={reset} className="min-h-11 py-2 text-sm underline underline-offset-4">Back to name search</button>
    </form> : <form className="mt-6 space-y-5" onSubmit={event => {
      event.preventDefault();
      const found = sampleGuests.some(guest => guest.toLowerCase() === name.trim().replace(/\s+/g, " ").toLowerCase());
      setMatched(found); setError(found ? "" : "This draft uses sample invitations only. Please try Alex Reyes or Jamie Reyes.");
    }}>
      <label htmlFor="ba-guest-name" className="block text-base">Full invited name</label>
      <input id="ba-guest-name" ref={searchInput} required maxLength={150} minLength={2} value={name} autoComplete="off" aria-describedby={`ba-preview-notice${error ? " ba-search-error" : ""}`} aria-invalid={!!error} className={fieldClass} placeholder="Try Alex Reyes" onChange={event => { setName(event.target.value); setError(""); }} />
      {error && <p id="ba-search-error" role="alert" className="text-sm leading-7 text-[rgb(var(--ba-error))]">{error}</p>}
      <button type="submit" className="bg-[rgb(var(--ba-accent))] text-[rgb(var(--ba-ivory))] transition-colors hover:bg-[rgb(var(--ba-accent-dark))] flex min-h-12 w-full items-center justify-center gap-3 px-6 py-4 text-sm"><Search aria-hidden="true" size={17} />Find sample invitation</button>
    </form>}
  </div>;
}
