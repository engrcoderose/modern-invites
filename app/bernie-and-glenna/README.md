# Bernie & Glenna

Draft route: `/bernie-and-glenna`. Source: Ms. Glenna's Classic Package wedding questionnaire. Romantic passport/travel theme, sage green and metallic silver. All client files are isolated here; no admin records or database changes were made.

## Content and assets

- `data/wedding.ts`: event, venues, deadline, contact and song reference.
- `data/entourage.ts`: full entourage. Names preserve the supplied spellings, with title case formatting; † represents the questionnaire's memorial + marks.
- `assets/bernie-and-glenna.jpg`: couple photo embedded in the supplied questionnaire, extracted without alteration, used in the upper frame.
- `assets/bernie-and-glenna-celebration.webp`: user-supplied IMG_8744.jpeg, normalized and resized to 800px wide for the lower portrait.
- `assets/passport/`: the supplied passport, stamps and fingerprint-heart artwork, compressed to WebP with provenance sidecars. Stamp and heart transparency is preserved; the paper's outer white margin is cropped.
- `assets/countdown/`: the supplied stamp background and boarding-pass artwork, optimized as transparent WebPs. `sections/CountdownSection.tsx` overlays the live clock and journey text; the “Save the Date” heading downloads the existing calendar event.
- No relationship story, precise Australian departure city, reception start time, gift details, or attire restrictions were supplied; none are invented.
- The supplied music hyperlink is a YouTube search, not a playable audio file. The footer song link was removed as requested. Background playback awaits an approved audio asset.

## RSVP integration

`components/RsvpPreview.tsx` is an explicitly labelled, network-free frontend preview. Names, attendance, optional note, required validation and a reply summary can be reviewed. Nothing is persisted or submitted. Guests are directed to contact Glenna to confirm.

After the user creates the admin event and finalizes the draft, replace this adapter with the shared Smart RSVP name-search/party-response flow, using the confirmed event slug and configured guest roster. Keep named-guest restrictions. Do not invent event IDs or treat the preview as received attendance.

## Opening and accessibility

Every fresh visit opens on the passport. Main content is hidden and inert until the cover's animation completes. Repeated activation is guarded. Reduced motion hands off immediately; focus moves to the main content. Mobile navigation supports Escape, forms use native validation, and a no-JavaScript fallback includes essential event details. Entourage lists remain fully visible; the FAQ section has been removed.
