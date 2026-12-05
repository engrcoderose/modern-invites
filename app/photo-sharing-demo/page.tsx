import type { Metadata } from "next";
import { PhotoSharingDemo } from "./components/photo-sharing-demo";

export const metadata: Metadata = {
  title: "Photo Sharing Demo | Modern Invites",
  description: "Try a guest photo gallery and named albums in this interactive Modern Invites demonstration.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function DemoPage({ searchParams }: { searchParams: Promise<{ package?: string }> }) {
  const mode = (await searchParams).package === "album" ? "album" : "simple";
  return <PhotoSharingDemo key={mode} withAlbums={mode === "album"} />;
}
