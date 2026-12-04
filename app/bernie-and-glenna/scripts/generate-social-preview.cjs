const fs = require("node:fs/promises");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { ImageResponse } = require("next/og");
const { Globe2, Plane } = require("lucide-react");
const sharp = require("sharp");

const h = React.createElement;
const clientRoot = path.resolve(__dirname, "..");
const repositoryRoot = path.resolve(clientRoot, "../..");

function icon(Component, size, strokeWidth, style) {
  const svg = renderToStaticMarkup(h(Component, { size, stroke: "#edf0eb", strokeWidth }));
  return h("img", { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`, width: size, height: size, style });
}

// A landscape rendering of OpeningCover's closed passport for social previews.
// Regenerate when its names, date, artwork, fonts, or cover styling change.
async function main() {
  const [script, serif, sans] = await Promise.all([
    fs.readFile(path.join(repositoryRoot, "public/leslie-and-serj/fonts/imperial-script.ttf")),
    fs.readFile(path.join(repositoryRoot, "public/leslie-and-serj/fonts/instrument-serif.ttf")),
    fs.readFile(require.resolve("next/dist/compiled/@vercel/og/noto-sans-v27-latin-regular.ttf")),
  ]);
  const response = new ImageResponse(
    h("div", { style: { display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#b1bea9", color: "#edf0eb", fontFamily: "Cover Sans" } },
      h("div", { style: { display: "flex", position: "relative", flexDirection: "column", alignItems: "center", width: 300, height: 554, padding: "30px 28px", background: "#526b55", borderRadius: "5px 18px 18px 5px", boxShadow: "12px 22px 50px #2f422d38" } },
        h("div", { style: { position: "absolute", display: "flex", top: 11, right: 11, bottom: 11, left: 11, border: "1px solid #dce1df80", borderRadius: "2px 11px 11px 2px" } }),
        h("div", { style: { display: "flex", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" } }, "Wedding passport"),
        h("div", { style: { display: "flex", position: "relative", width: 80, height: 80, alignItems: "center", justifyContent: "center", marginTop: 25, marginBottom: 23 } },
          icon(Globe2, 60, 0.65),
          icon(Plane, 25, 1, { position: "absolute", right: -5, top: 6, transform: "rotate(-12deg)" }),
        ),
        h("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "Cover Script", fontSize: 59, lineHeight: 0.95 } },
          h("span", null, "Bernie"), h("span", null, "& Glenna"),
        ),
        h("div", { style: { display: "flex", fontFamily: "Cover Serif", fontSize: 20, marginTop: 12 } }, "10 January 2027"),
        h("div", { style: { display: "flex", alignItems: "center", width: "100%", gap: 12, marginTop: 27, fontSize: 10 } },
          h("span", null, "Australia"),
          h("div", { style: { display: "flex", position: "relative", flex: 1, alignItems: "center", justifyContent: "center" } },
            h("div", { style: { display: "flex", position: "absolute", width: "100%", borderTop: "1px dashed #dce1df90" } }),
            icon(Plane, 19, 1, { background: "#526b55" }),
          ),
          h("span", null, "Philippines"),
        ),
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: 41, marginTop: 28, borderRadius: 2, background: "linear-gradient(115deg, #c3cbc8, #f2f4f0 45%, #c8d0cb)", color: "#2f4637", fontSize: 12 } }, "Open invitation"),
        h("div", { style: { display: "flex", fontSize: 12, marginTop: 18 } }, "A passport to forever"),
      ),
    ),
    { width: 1200, height: 630, fonts: [
      { name: "Cover Script", data: script, weight: 400, style: "normal" },
      { name: "Cover Serif", data: serif, weight: 400, style: "normal" },
      { name: "Cover Sans", data: sans, weight: 400, style: "normal" },
    ] },
  );
  const destination = path.join(clientRoot, "assets/sharing/opening-passport.jpg");
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await sharp(Buffer.from(await response.arrayBuffer())).jpeg({ quality: 90, mozjpeg: true }).toFile(destination);
  console.log(`Created ${destination}`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
