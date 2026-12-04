"use client";

import { useSyncExternalStore } from "react";

const portraitQuery = "(max-width: 767px), (max-aspect-ratio: 4/5)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(portraitQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const getSnapshot = () => window.matchMedia(portraitQuery).matches;
const getServerSnapshot = () => false;

export default function usePortraitViewport() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
