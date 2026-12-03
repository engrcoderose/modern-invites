"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import OpeningCover from "./OpeningCover";
import Introduction from "../sections/Introduction";
import Itinerary from "../sections/Itinerary";
import Entourage from "../sections/Entourage";
import CoupleMemories from "../sections/CoupleMemories";
import GuestGuide from "../sections/GuestGuide";
import RsvpPreview from "./RsvpPreview";
import PostcardFooter from "../sections/PostcardFooter";
import GuestReminders from "../sections/GuestReminders";
import WeddingHashtag from "../sections/WeddingHashtag";
import BackgroundMusic, { type BackgroundMusicHandle } from "./BackgroundMusic";
import { wedding } from "../data/wedding";
import styles from "../styles/wedding.module.css";
import Reveal, { InvitationMotion } from "./Reveal";

const links = [{ href: "#itinerary", label: "The day" }, { href: "#entourage", label: "Entourage" }, { href: "#guest-guide", label: "Guest guide" }, { href: "#rsvp", label: "RSVP" }];

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const [coverDismissed, setCoverDismissed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const heading = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const music = useRef<BackgroundMusicHandle>(null);
  function finishOpening() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpened(true);
  }
  useEffect(() => {
    if (coverDismissed) { heading.current?.focus({ preventScroll: true }); return; }
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prior; };
  }, [coverDismissed]);

  return <div className={`${styles.invitation} min-h-dvh`}>
    <BackgroundMusic ref={music} visible={opened} />
    {!coverDismissed && <OpeningCover onReveal={finishOpening} onComplete={() => setCoverDismissed(true)} onOpen={() => { void music.current?.play(); }} />}
    <div style={{ visibility: opened ? "visible" : "hidden" }} inert={!opened} aria-hidden={!opened || undefined}>
      <a className={`${styles.skipLink} fixed left-4 top-4 z-50 px-5 py-3`} href="#main-invitation">Skip to invitation</a>
      <header className={`${styles.header} relative z-20 px-6 md:px-12`} onKeyDown={(event) => { if (event.key === "Escape" && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } }}>
        <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-6"><a href="#invitation" aria-label="Bernie and Glenna, back to invitation" className={`${styles.monogram} inline-flex min-h-11 items-center`}>B<span>&</span>G</a><nav aria-label="Wedding navigation" className="hidden items-center gap-8 md:flex">{links.map((link) => <a key={link.href} href={link.href} className={`${link.href === "#rsvp" ? styles.navReply : ""} inline-flex min-h-11 items-center px-3 text-sm`}>{link.label}</a>)}</nav><button type="button" ref={menuButton} className="flex size-11 items-center justify-center md:hidden" aria-expanded={menuOpen} aria-controls="bg-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button></div>
        {menuOpen && <nav id="bg-menu" aria-label="Mobile wedding navigation" className={`${styles.mobileMenu} absolute inset-x-0 top-full grid px-6 pb-5 md:hidden`}>{links.map((link) => <a key={link.href} href={link.href} className="flex min-h-12 items-center" onClick={() => setMenuOpen(false)}>{link.label}</a>)}</nav>}
      </header>
      <InvitationMotion.Provider value={opened}>
      <main id="main-invitation" ref={heading} tabIndex={-1}><Introduction /><Itinerary /><CoupleMemories /><Entourage /><GuestGuide /><WeddingHashtag /><GuestReminders /><Reveal><RsvpPreview /></Reveal></main>
      <PostcardFooter />
      </InvitationMotion.Provider>
    </div>
    <noscript><div className={`${styles.noScript} fixed inset-0 z-[60] overflow-auto p-8`}><h1>Bernie & Glenna</h1><p className="my-6">January 10, 2027 · 1:00 PM</p><p>St. Francis Xavier Parish Church, Brgy. Buntay, Abuyog, Leyte. Please arrive by 12:30 PM.</p><p className="my-6">Reception follows at Judge Eliseo Nitafan Lopez Function Hall, Abuyog Academy, Brgy. Bito, Abuyog, Leyte.</p><p>Semi-formal attire. Invitations are for named guests only. Please reply by December 30, 2026 to <a href={`mailto:${wedding.email}`}>{wedding.email}</a>.</p><p className="mt-6">Enable JavaScript for the full invitation.</p></div></noscript>
  </div>;
}
