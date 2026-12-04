# Bernie & Glenna

Public URL: `https://bernieandglennawedding.moderninvites.com/` (the requested hostname). Local test route: `/bernie-and-glenna`, available on localhost, IPv4 loopback, and IPv6 loopback in development and local production previews. Direct requests to this path return an uncached 404 on deployed hosts; the public hostname's root is rewritten internally to the invitation. Configure this domain on the existing Vercel project and deploy the routing change before sharing the public URL.

Source: Ms. Glenna's Classic Package wedding questionnaire and subsequent client revisions. Romantic passport/travel theme, sage green and metallic silver, with forest green and warm beige added to the attire palette. All client files are isolated here; no admin records or database changes were made.

## Content and assets

- `assets/sharing/opening-passport.jpg`: 1200×630 opening-screen social preview, explicitly used by Open Graph and Twitter metadata. Its static import produces a content-hashed public asset URL on the wedding domain. Regenerate with `node app/bernie-and-glenna/scripts/generate-social-preview.cjs` when the opening cover changes.
- `data/wedding.ts`: event, venues, deadline, contact and song reference.
- `data/entourage.ts`: full entourage. Names preserve the supplied spellings, with title case formatting; † represents the questionnaire's memorial + marks.
- `assets/guest-qr.png`: the supplied RSVP QR code, losslessly compressed. `sections/Rsvp.tsx` follows the supplied sage RSVP reference, with the confirmed deadline and a clickable link from `data/wedding.ts`. Its decoded destination is `https://view.page/3y6NfU`; the external document's contents and submission have not been verified.
- `assets/bernie-and-glenna.jpg`: couple photo embedded in the supplied questionnaire, extracted without alteration, used in the upper frame.
- `assets/bernie-and-glenna-celebration.webp`: user-supplied IMG_8744.jpeg, normalized and resized to 800px wide for the lower portrait.
- `assets/passport/`: the supplied passport, stamps and fingerprint-heart artwork, compressed to WebP with provenance sidecars. Stamp and heart transparency is preserved; the paper's outer white margin is cropped.
- `assets/countdown/`: the supplied stamp background and boarding-pass artwork, optimized as transparent WebPs. `sections/CountdownSection.tsx` overlays the live clock and journey text; the “Save the Date” heading downloads the existing calendar event.
- No relationship story, precise Australian departure city, reception start time, gift details, or attire restrictions were supplied; none are invented.
- The supplied music hyperlink is a YouTube search, not a playable audio file. The footer song link was removed as requested. Background playback awaits an approved audio asset.

## RSVP integration

Guests scan or tap the supplied QR code to open the external RSVP page. The former local preview form has been removed. The invitation does not collect or persist replies locally; the external destination handles responses. Named-guest restrictions and the contact link remain visible. No admin records or backend configuration were created or changed.

## Opening and accessibility

Every fresh visit opens on the passport. Main content is hidden and inert until the cover's animation completes. Repeated activation is guarded. Reduced motion hands off immediately; focus moves to the main content. Mobile navigation supports Escape, the RSVP link has a visible keyboard focus state, and a no-JavaScript fallback includes essential event details. Entourage lists remain fully visible; the FAQ section has been removed.
