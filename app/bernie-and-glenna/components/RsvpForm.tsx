import type { FormEventHandler, Ref } from "react";
import type { RsvpDraft } from "./RsvpPreview";
import styles from "../styles/rsvp.module.css";

type Props = { draft: RsvpDraft | null; nameRef: Ref<HTMLInputElement>; onSubmit: FormEventHandler<HTMLFormElement> };

export default function RsvpForm({ draft, nameRef, onSubmit }: Props) {
  return (
    <form id="bg-rsvp-form" onSubmit={onSubmit} className="mt-6 space-y-6">
      <div className={`${styles.question} pb-6`}>
        <label htmlFor="bg-name" className="mb-3 block text-sm font-medium">Your full name <span aria-hidden="true">*</span></label>
        <input ref={nameRef} id="bg-name" name="name" autoComplete="name" defaultValue={draft?.name} required maxLength={120} placeholder="Enter your full name" className={`${styles.input} min-h-12 w-full px-3 py-3`} onInput={(event) => event.currentTarget.setCustomValidity("")} />
      </div>
      <fieldset className={`${styles.question} pb-6`}>
        <legend className="mb-3 text-sm font-medium">Will you join us? <span aria-hidden="true">*</span></legend>
        <div className="space-y-2">
          {[{ value: "attending", label: "Joyfully attending" }, { value: "declined", label: "Unable to attend" }].map((option) => (
            <label className={`${styles.radioOption} flex min-h-12 cursor-pointer items-center gap-3 px-3 py-3 text-sm`} key={option.value}>
              <input type="radio" name="attendance" value={option.value} defaultChecked={draft?.attendance === option.value} required className="size-4 shrink-0" />{option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="bg-message" className="mb-3 block text-sm font-medium">A note for the couple <span className="font-normal">(optional)</span></label>
        <textarea id="bg-message" name="message" rows={3} defaultValue={draft?.message} maxLength={1000} placeholder="Leave a little love…" className={`${styles.input} w-full resize-y px-3 py-3`} />
      </div>
      <button type="submit" className={`${styles.primaryButton} min-h-12 w-full px-6 py-3`}>Preview my reply</button>
    </form>
  );
}
