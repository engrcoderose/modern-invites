import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { wedding } from "./data";

export const alt = `${wedding.title}'s wedding invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const asset = (name: string) => readFile(join(process.cwd(), "app/oliver-and-precious/assets/design", name));
  const [font, garden, envelope] = await Promise.all([
    readFile(join(process.cwd(), "public/oliver-and-precious/fonts/instrument-serif.ttf")),
    asset("garden-opening-sharing.jpg"), asset("garden-envelope-sharing.png"),
  ]);
  return new ImageResponse(
    <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", background: "#52623c", color: "#fffaf1", fontFamily: "Instrument Serif", alignItems: "center", flexDirection: "column" }}>
      {/* ImageResponse needs embedded PNG/JPEG assets, rather than WebP. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/jpeg;base64,${garden.toString("base64")}`} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover" }} />
      <div style={{ display: "flex", position: "absolute", inset: 0, background: "#18271038" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${envelope.toString("base64")}`} alt="" width={500} height={375} style={{ marginTop: 32, objectFit: "contain" }} />
      <div style={{ display: "flex", marginTop: 12, fontSize: 56 }}>{wedding.title}</div>
      <div style={{ display: "flex", marginTop: 10, fontSize: 26 }}>{wedding.date}</div>
      <div style={{ display: "flex", position: "absolute", bottom: 30, fontSize: 20 }}>Open our wedding invitation</div>
    </div>,
    { ...size, fonts: [{ name: "Instrument Serif", data: font, weight: 400, style: "normal" }] },
  );
}
