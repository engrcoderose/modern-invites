"use client";

import type { ReactNode } from "react";
import type { EntourageName } from "../data";
import { Ornament } from "./artwork";

export function Names({
  names,
  paired = false,
  className = "",
}: {
  names: EntourageName[];
  paired?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`op-names grid gap-y-0.5 ${paired ? "grid-cols-2 gap-x-6 [@media(max-width:700px)]:gap-x-4" : ""} ${className}`}
    >
      {names.map((person, index) => (
        <p key={`${person.name}-${index}`}>
          {person.name}
          {person.needsReview && (
            <sup aria-label="spelling awaiting confirmation">*</sup>
          )}
        </p>
      ))}
    </div>
  );
}

export function PartyGroup({
  title,
  names,
  paired = false,
  portrait,
  namesClassName,
}: {
  title: string;
  names: EntourageName[];
  paired?: boolean;
  portrait?: ReactNode;
  namesClassName?: string;
}) {
  return (
    <div className="op-party-group flex flex-col items-center gap-2.5">
      {portrait}
      <h3 className="op-label">{title}</h3>
      <Names names={names} paired={paired} className={namesClassName} />
    </div>
  );
}

export function PartyPage({
  title,
  children,
  review = false,
  honorAttendants,
  heading = "With Love and Gratitude",
  serifTitle = false,
}: {
  title?: string;
  children: ReactNode;
  review?: boolean;
  honorAttendants?: ReactNode;
  heading?: string;
  serifTitle?: boolean;
}) {
  return (
    <div
      className={`op-party-page flex flex-col items-center gap-7 [@media(max-width:700px)]:gap-6 ${honorAttendants ? "[@media(max-height:740px)]:gap-5 [@media(max-height:740px)]:pb-8" : ""}`}
    >
      <div className="flex flex-col items-center gap-4 [@media(max-width:700px)]:gap-3">
        <Ornament className={`op-ornament !m-0 !h-5 ${honorAttendants ? "[@media(max-height:740px)]:hidden" : ""}`} />
        <h2 className="op-gratitude-heading">{heading}</h2>
      </div>
      {title && (
        <h3
          className={
            serifTitle
              ? "op-party-serif-title"
              : "text-[32px] [@media(max-width:700px)]:text-[26px]"
          }
        >
          {title}
        </h3>
      )}
      {honorAttendants}
      <div className="op-party-content mx-auto w-full max-w-[560px]">
        {children}
      </div>
      {review && (
        <p className="op-review-note">* Name spelling to be confirmed.</p>
      )}
    </div>
  );
}

