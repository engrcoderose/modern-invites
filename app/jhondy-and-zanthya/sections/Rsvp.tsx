"use client";

import { OpenRsvpForm } from "@/components/smart-rsvp/OpenRsvpForm";
import type { CSSProperties } from "react";
import { wedding } from "../data/wedding";
import Reveal from "../components/Reveal";

const theme = { "--smart-rsvp-accent":"var(--jz-mauve)", "--smart-rsvp-heading":"var(--jz-ink)", "--smart-rsvp-border":"var(--jz-rose)", "--smart-rsvp-border-soft":"var(--jz-line)", "--smart-rsvp-soft":"var(--jz-blush)" } as CSSProperties;
// Injected preview submitter never calls the shared production API.
async function previewReply() { return {preview:true}; }

export default function Rsvp() {
  return <section id="rsvp" aria-labelledby="jz-rsvp-title" className="jz-paper relative px-6 pb-14 pt-20 sm:px-10 sm:pt-28" style={theme}><Reveal className="mx-auto max-w-lg"><div className="text-center"><h2 id="jz-rsvp-title" className="jz-heading">Kindly respond</h2><p className="mt-5 text-base italic leading-8">Let us know if you can celebrate with us<br />by {wedding.deadline}.</p><p className="jz-preview-note mt-6 text-sm leading-7">Invitation draft · Replies are not sent or saved.</p></div><div className="jz-rsvp-form mt-10"><OpenRsvpForm event={{name:wedding.title,slug:"jhondy-zanthya-draft",rsvpDeadline:null,accessMode:"open",responseMode:"individual"}} preview onSubmit={previewReply} appearance="minimal" description="Use sample details to preview your reply." fields={{email:false,dietaryRestrictions:false,message:false}} /></div></Reveal></section>;
}
