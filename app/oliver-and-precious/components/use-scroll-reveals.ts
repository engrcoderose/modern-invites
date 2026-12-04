"use client";

import { useEffect, type RefObject } from "react";

const copyTargets = [
  "h1", "h2", "h3", "p", ".op-party-group", ".op-faq-item",
  ".op-countdown-frame", "button", "a.op-button", "a.op-map", "label",
  "ol > li", "ul[aria-label]", "figure", "img", "svg[aria-hidden]",
  ".op-gift-illustration", "[data-op-reveal]",
].join(",");
const artTargets = ".op-invitation-pastel, .op-invitation-calla, .op-gift-lace, .op-party-flower, .op-attire-flowers, .op-attire-lace, .op-faq-trims";
const illustrationTargets = ".op-venue-art img, .op-gift-illustration, .op-opening-logo, .op-invitation-pastel, .op-invitation-calla, .op-party-flower";

export function useScrollReveals(section: RefObject<HTMLElement | null>, ready: boolean, reducedMotion: boolean | null) {
  useEffect(() => {
    const root = section.current;
    if (!root || !ready || reducedMotion || !("IntersectionObserver" in window)) return;

    const content = root.querySelector(".op-page-content") ?? root;
    const observed = new WeakSet<Element>();
    const artwork = new Set<Element>();
    const illustrations = new Set<HTMLElement>();
    const visibleIllustrations = new Set<HTMLElement>();
    function updateIllustrationPlayback() {
      illustrations.forEach((element) => {
        element.style.setProperty("--op-float-play", !document.hidden && visibleIllustrations.has(element) ? "running" : "paused");
      });
    }
    const visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) visibleIllustrations.add(element);
        else visibleIllustrations.delete(element);
      });
      updateIllustrationPlayback();
    });
    document.addEventListener("visibilitychange", updateIllustrationPlayback);
    const observer = new IntersectionObserver((entries) => {
      let stagger = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        const isArt = artwork.has(element) || element.matches("svg, .op-gift-illustration");
        const kind = element.matches(`img, figure, .op-countdown-frame, ${illustrationTargets}`) ? "image"
          : isArt ? "art"
          : element.matches("h1, h2, h3.op-venue-name") ? "title"
          : element.matches("button, a, label") ? "control" : "copy";
        element.style.setProperty("--op-reveal-opacity", getComputedStyle(element).opacity);
        element.style.setProperty("--op-reveal-delay", `${Math.min(stagger * 100, 400)}ms`);
        element.dataset.opScroll = kind;
        observer.unobserve(element);
        stagger += 1;
      }
    }, { threshold: 0, rootMargin: "0px 0px 32px 0px" });
    function observeTargets() {
      const candidates = Array.from(content.querySelectorAll<HTMLElement>(copyTargets));
      // Never double-animate a group's children, or move individual form inputs.
      const groups = candidates.filter((element) => !candidates.some((parent) => parent !== element && parent.contains(element)));
      const decorations = Array.from(root!.querySelectorAll<HTMLElement>(artTargets));
      decorations.forEach((element) => artwork.add(element));
      [...groups, ...decorations].forEach((element) => {
        if (element.matches(illustrationTargets) && !illustrations.has(element)) {
          illustrations.add(element);
          element.dataset.opIllustration = "";
          visibilityObserver.observe(element);
        }
        if (observed.has(element) || element.dataset.opScroll) return;
        // Hero copy keeps its opening sequence; the illustration enters once the cover is gone.
        if (root!.id === "home" && !artwork.has(element) && !element.matches(".op-opening-logo")) return;
        observed.add(element);
        observer.observe(element);
      });
    }
    observeTargets();
    // New RSVP form states can arrive after a guest selects their invitation.
    const mutations = root.id === "rsvp" ? new MutationObserver(observeTargets) : null;
    mutations?.observe(content, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", updateIllustrationPlayback);
      illustrations.forEach((element) => element.style.setProperty("--op-float-play", "paused"));
      mutations?.disconnect();
    };
  }, [section, ready, reducedMotion]);
}
