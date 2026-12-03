"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import InvitationSection from "./invitation-section";
import OpeningScreen from "./opening-screen";
import { wedding } from "../data";
import { Monogram, StationeryCorners } from "./artwork";
import { createInvitationPages } from "../sections/pages";
import { MusicControl } from "./music-control";
import { WoodlandBackdrop } from "./woodland-backdrop";
import { media } from "../data/media";
import { GiftLaceCorners, InvitationArtwork, PaperTexture } from "./invitation-artwork";
import { AttireArtwork } from "./attire-artwork";
import { InvitationFooter } from "./invitation-footer";
import { FaqTrims } from "./faq-trims";
import { PartyFlowerCorners } from "./party-flower-corners";
import timelineBackground from "../assets/design/timeline-bg-2.webp";

const chapters = [
  ["Wedding Party", "entourage"],
  ["Our Love Story", "our-story"],
  ["Attire Guide", "attire"],
  ["Gift Note", "gifts"],
  ["FAQs", "questions"],
  ["Timeline & Venue", "timeline"],
  ["RSVP", "rsvp"],
];
export default function Invitation() {
  const [openingScreen, setOpeningScreen] = useState(true);
  const finishOpening = useCallback(() => setOpeningScreen(false), []);
  const book = useRef<HTMLDivElement>(null);
  const music = useRef<HTMLAudioElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const controlsOpacity = useMotionValue(0);
  const returnToEnvelope = useCallback(() => {
    setMenuOpen(false);
    history.replaceState(null, "", `${location.pathname}${location.search}`);
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpeningScreen(true);
  }, []);

  useEffect(() => {
    // Persist the final opacity instead of cancelling a native fill back to 0.
    const animation = animate(controlsOpacity, openingScreen ? 0 : 1, {
      duration: reduceMotion ? 0.15 : 0.65,
    });
    return () => animation.stop();
  }, [controlsOpacity, openingScreen, reduceMotion]);

  const goTo = useCallback((id: string, smooth = true) => {
    const section = document.getElementById(id);
    if (!section) return;
    setMenuOpen(false);
    history.replaceState(null, "", `#${id}`);
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: smooth && !reduceMotion ? "smooth" : "instant", block: "start" });
  }, [reduceMotion]);

  async function copyHashtag() {
    if (!wedding.hashtag) return;
    try {
      await navigator.clipboard.writeText(wedding.hashtag);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  const pages = createInvitationPages({
    copyHashtag,
    copied,
    copyError,
  });

  useEffect(() => {
    if (openingScreen) return;
    const readHash = () => {
      const hash = location.hash.slice(1);
      const aliases: Record<string, string> = {
        invitation: "home",
        reception: "the-day",
        "photo-break": "the-day",
        together: "attire",
        "honor-attendants": "wedding-party",
        "principal-sponsors-1": "principal-sponsors",
        "principal-sponsors-2": "principal-sponsors",
        "secondary-sponsors": "wedding-party",
        flowers: "bearers",
        "questions-2": "questions",
        "questions-3": "questions",
        "questions-4": "questions",
        "questions-5": "questions",
      };
      const resolvedHash = aliases[hash] || hash;
      if (hash !== resolvedHash)
        history.replaceState(null, "", `#${resolvedHash}`);
      goTo(resolvedHash || "home", false);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [openingScreen, goTo]);

  return (
    <div className="min-h-dvh bg-[#ffffff]">
      <div
        ref={book}
        style={{ visibility: openingScreen ? "hidden" : "visible" }}
        inert={openingScreen}
        aria-hidden={openingScreen || undefined}
        className={`op-wedding op-book ${openingScreen ? "fixed inset-0 overflow-hidden" : "relative"}`}
        onKeyDown={(event) => {
          if (
            (event.target as HTMLElement).closest(
              "input,select,textarea,iframe,video,audio,[contenteditable=true]",
            )
          )
            return;
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
            return;
          }
        }}
      >
        <a
          className="op-skip absolute top-[-100px] left-[15px] p-[15px] z-[100]"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            goTo("home");
            book.current
              ?.querySelector<HTMLElement>("#home")
              ?.focus({ preventScroll: true });
          }}
        >
          Skip to invitation
        </a>
        <motion.header
          style={{ opacity: controlsOpacity }}
          className="op-nav sticky top-0 h-[70px] [@media(max-width:700px)]:h-[60px] py-0 px-[5%] flex items-center justify-between z-[30] [@media(max-width:700px)]:py-0 [@media(max-width:700px)]:px-[6%]"
        >
          <a
            href="#home"
            className="op-brand flex items-center gap-[25px] [@media(max-width:700px)]:gap-[17px]"
            aria-label={`${wedding.title}, back to beginning`}
            onClick={(event) => {
              event.preventDefault();
              goTo("home");
            }}
          >
            <Monogram />
            <span className="op-brand-date pl-[25px] [@media(max-width:700px)]:pl-[17px]">
              {wedding.date}
            </span>
          </a>
          <nav
            className="op-desktop-nav flex gap-8 items-center [@media(max-width:1000px)]:hidden"
            aria-label="Wedding navigation"
          >
            {chapters.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(id);
                }}
              >
                {label}
                {id === "rsvp" && <ArrowUpRight size={13} />}
              </a>
            ))}
          </nav>
          <button
            ref={menuButton}
            className="op-menu-toggle hidden [@media(max-width:1000px)]:flex [@media(max-width:1000px)]:p-[10px] [@media(max-width:1000px)]:mr-[-10px]"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="op-mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          {menuOpen && (
            <nav
              id="op-mobile-nav"
              className="op-mobile-nav hidden [@media(max-width:1000px)]:flex [@media(max-width:1000px)]:flex-col [@media(max-width:1000px)]:absolute [@media(max-width:1000px)]:top-full [@media(max-width:1000px)]:left-0 [@media(max-width:1000px)]:right-0"
              aria-label="Mobile wedding navigation"
            >
              {[...chapters, ["Wedding Countdown", "save-the-date"]].map(
                ([label, id]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(id);
                    }}
                  >
                    {label}
                    <ArrowUpRight size={15} />
                  </a>
                ),
              )}
            </nav>
          )}
        </motion.header>

        <main aria-label="Wedding invitation">
          {pages.map((page) => (
            <InvitationSection
              key={page.id}
              id={page.id}
              label={page.label}
              revealReady={!openingScreen}
              className={`op-book-page relative flex scroll-mt-[70px] flex-col [@media(max-width:700px)]:scroll-mt-[60px] ${page.id === "save-the-date" ? "min-h-[340px] sm:min-h-[480px] lg:min-h-[620px]" : "min-h-[calc(100svh-70px)] [@media(max-width:700px)]:min-h-[calc(100svh-60px)]"} op-tone-${page.tone || "ivory"} ${page.id === "home" ? "op-is-cover" : ""}`}
            >
              {page.tone === "woodland" && (
                <WoodlandBackdrop src={page.id === "the-day" ? media.venueBackground : undefined} />
              )}
              {page.id === "home" && <InvitationArtwork />}
              {page.id === "our-story" && <PaperTexture />}
              {page.id === "entourage" && <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true"><PaperTexture /></div>}
              {page.id === "entourage" && <PartyFlowerCorners />}
              {page.id === "gifts" && <GiftLaceCorners />}
              {["attire", "rsvp"].includes(page.id) && <AttireArtwork />}
              {page.id === "questions" && <FaqTrims />}
              {page.id === "timeline" && <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: `url(${timelineBackground.src})`, backgroundSize: "600px auto" }} />}
              {!["home", "save-the-date", "our-story", "entourage", "the-day", "attire", "timeline", "gifts", "questions", "rsvp"].includes(page.id) && <StationeryCorners />}
              <div
                className={`op-page-content relative z-[1] flex flex-1 flex-col text-center ${page.id === "save-the-date" ? "px-[3%] py-10 sm:px-[6%] sm:py-14" : page.id === "timeline" ? "px-[3%] py-6 sm:py-10" : "px-[10%] py-20 [@media(max-width:700px)]:px-[9%] [@media(max-width:700px)]:py-16"} ${page.id === "the-day" ? "[@media(max-width:700px)]:px-[7%]" : ""}`}
              >
                {page.content}
              </div>
            </InvitationSection>
          ))}
        </main>
        <InvitationFooter onBackToEnvelope={returnToEnvelope} revealReady={!openingScreen} />
        <MusicControl audio={music} />
      </div>
      {openingScreen && (
        <OpeningScreen
          onOpen={() => {
            // A rejected play request leaves the manual music control available.
            void music.current?.play().catch(() => {});
          }}
          onOpened={finishOpening}
        />
      )}
    </div>
  );
}
