"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { wedding } from "../data/wedding";
import RsvpForm from "./RsvpForm";
import Reveal from "./Reveal";
import styles from "../styles/rsvp.module.css";

export type RsvpDraft = { name: string; attendance: "attending" | "declined"; message: string };

export default function RsvpPreview() {
  const [reply, setReply] = useState<RsvpDraft | null>(null);
  const [draft, setDraft] = useState<RsvpDraft | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const hasPreviewed = useRef(false);
  const [deadlineMonth, deadlineDay, deadlineYear] = wedding.deadline.replace(",", "").split(" ");

  useEffect(() => {
    if (reply) { hasPreviewed.current = true; summary.current?.focus(); }
    else if (hasPreviewed.current) nameInput.current?.focus();
  }, [reply]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) { const input = event.currentTarget.elements.namedItem("name") as HTMLInputElement; input.setCustomValidity("Please enter your full name."); input.reportValidity(); return; }
    const nextReply: RsvpDraft = { name, attendance: data.get("attendance") === "attending" ? "attending" : "declined", message: String(data.get("message") ?? "").trim() };
    setDraft(nextReply);
    setReply(nextReply);
  }

  return (
    <section id="rsvp" className={`${styles.section} px-4 py-16 sm:px-8 md:py-24`} aria-labelledby="rsvp-heading">
      <div className="mx-auto w-full max-w-[560px]">
        <div className={styles.ticketHeader}>
          <Reveal as="h2" variant="text" id="rsvp-heading" className={`${styles.passTitle} px-4 py-4 text-center`}>Boarding pass</Reveal>
          <div className="space-y-2 p-3 sm:p-4">
            <p className={`${styles.infoStrip} px-3 py-2`}>The wedding of: <strong>{wedding.names}</strong></p>
            <p className={`${styles.infoStrip} px-3 py-2`}>Destination: <strong>Abuyog, Leyte</strong></p>
          </div>
        </div>
        <div className={`${styles.formPanel} relative px-5 py-7 sm:px-8 sm:py-8`}>
          <Reveal as="h3" variant="text" delay={0.1} className={`${styles.formTitle} mb-4 text-center`}>Kindly Reply</Reveal>
          <Reveal as="p" variant="text" delay={0.16} className="mb-4 text-sm leading-7">Your presence would make our day even more special. We would love to know if you’ll be joining us.</Reveal>
          <Reveal as="p" variant="text" delay={0.22} className="mb-5 text-sm leading-7">{wedding.guestNote}</Reveal>
          {reply ? (
            <div id="bg-rsvp-summary" ref={summary} role="status" tabIndex={-1} className="py-8 text-center">
              <Check size={28} strokeWidth={1.2} className="mx-auto mb-4" aria-hidden="true" />
              <h4 className={`${styles.formTitle} mb-4`}>Your reply preview</h4>
              <p className="mb-3 break-words font-medium">{reply.name}</p>
              <p className="mb-4">{reply.attendance === "attending" ? "Joyfully attending" : "Unable to attend"}</p>
              {reply.message && <p className="mb-5 break-words text-sm leading-7">{reply.message}</p>}
              <p className="text-sm leading-7">This is a preview only. Your RSVP has not been submitted.</p>
              <button type="button" className={`${styles.textLink} mt-5 min-h-11 px-3`} onClick={() => setReply(null)}>Edit reply</button>
            </div>
          ) : <RsvpForm draft={draft} nameRef={nameInput} onSubmit={submit} />}
          <div className="mt-5 text-center"><a className={`${styles.textLink} inline-flex min-h-11 items-center text-sm`} href={`mailto:${wedding.email}`}>Contact Glenna</a></div>
        </div>
        <div className={`${styles.deadlineStub} relative flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-5 sm:gap-x-8`} aria-label={`RSVP by ${wedding.deadline}`}>
          <span className={styles.deadlineLabel}>RSVP by:</span>
          <span className="flex items-baseline gap-2"><span className={styles.deadlineMonth}>{deadlineMonth.slice(0, 3)}</span><strong className={styles.deadlineDay}>{deadlineDay}</strong><span className={styles.deadlineYear}>{deadlineYear}</span></span>
        </div>
      </div>
    </section>
  );
}
