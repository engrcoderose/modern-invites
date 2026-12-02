# Oliver & Precious

Route: `/oliver-and-precious`. This client-local invitation uses a swan-pond envelope opening, continuous vertical scrolling, sticky section navigation, focus handoff, and reduced-motion support. Page-turning controls and horizontal swipe interception have been removed. See `DESIGN.md` for the current visual system and `.impeccable/design.json` for its supplementary metadata.

## Confirmed event and editable content

The wedding is on 18 March 2027. The ceremony begins at 3:00 PM at Cove Garden, Cagayan de Oro. Reception is at Cove Garden (Talisay Pavillion), 7:00–9:00 PM. The countdown uses the ceremony time in the Philippines (UTC+08:00).

- `data/wedding.ts`: names, date, venues, timeline, attire, gifts, sample story, and RSVP switches.
- `data/faqs.ts`: the five supplied guest policies.
- `data/entourage.ts`: confirmed groom's parents Carlos A. Bartolome and Judith E. Bartolome, bride's parents Welver N. Tangunan and Josiebel M. Tangunan, and the pending officiating minister. Missing names appear as "To be announced".

The owner confirmed beige/light brown semi-formal outfits for guests and shades of blue formal outfits for principal sponsors. The Attire Guide uses illustrated examples with matching swatches. Edit the two groups in `attireDetails` in `data/wedding.ts`.

## Current visual theme and sequence

The theme is pastel Filipino garden stationery. The first sequence follows the owner's latest reference: the supplied swan-pond photo, rotated into landscape with an 80% olive wash, surrounds a floral lace-trimmed envelope button; opening reveals ivory crumpled paper with bottom-corner gumamela, the supplied transparent couple drawing, olive script formal names and date. The next section is the live “Counting Down to forever” scene, using a pink/mauve background, a faint speckled texture, and an ornate pale plaque. The former script-name/banderita cover and moving-logo morph have been replaced by a guarded fade/zoom envelope transition with a reduced-motion path.

The page order is invitation (`#home`), live countdown (`#save-the-date`), wedding party (`#entourage`), love story (`#our-story`), attire, gifts, FAQs, timeline, venue, RSVP, and the compact footer (`#with-love`). The later sections retain the established pastel botanical system, with the owner's exact eight palette swatches and dark derived inks. The navigation retains its OP mark.

Anastasia Script carries formal couple names, script date accents, and the countdown sentiment. Local OP Instrument Serif carries headings and countdown numerals; local OP Noto Serif carries prose, labels, and controls. All client styles remain scoped in `styles/wedding.css`; ordinary layout remains in Tailwind utilities.

## Artwork

`data/design-media.ts` is the entry point for the reference-led opening, invitation, and countdown artwork:

- `assets/design/swan-pond-opening.webp`: optimized supplied swan-pond background, displayed upright in landscape behind the envelope.
- `assets/design/garden-envelope.webp`: generated ivory envelope cutout with lace, flowers, and a gold wax seal; used as the opening button.
- `assets/design/ivory-paper.webp`: generated low-contrast crumpled ivory paper for the invitation.
- `assets/design/gumamela-flower.webp`: optimized supplied gumamela artwork at the invitation's bottom corners.
- `assets/design/lace-upper-left.webp`: optimized supplied lace, mirrored for invitation and gift corners.
- `assets/design/countdown-texture.webp`: optimized supplied speckled texture, shown subtly behind the plaque.
- `assets/design/countdown-plaque-hd.webp`: regenerated high-resolution ornate plaque. Its exterior is transparent and its pale central paper remains opaque.

Other retained artwork:

- `assets/design/wedding-couple-transparent.png`: transparent owner-supplied bride-and-groom drawing on the invitation. The superseded opaque source was removed during cleanup.
- `assets/design/botanical-corners.webp`: generated ornament retained in later pastel sections.
- `assets/venues/cove-garden-resort.webp`: optimized local copy of the owner-linked Cove Garden photo (Google Maps photo reference `CIHM0ogKEICAgID035TfMQ`), darkened and grainy behind pale ceremony/reception panels.
- `assets/venues/ceremony-pavilion-full.png` and `reception-pavilion-transparent.png`: supplied venue illustrations with their existing light-paper treatment.

The pond opening remains independent of the venue photo. Existing optimizer widths and shared 31-day image cache policy remain unchanged. Map links search the supplied venue names; exact map pins are not configured.

## Love story and pending materials

"Our Love Story" follows the invitation and countdown. Its owner-requested sample is clearly labeled for personalization. Replace `story` in `data/wedding.ts` and set `storyIsSample` to false once the couple confirms the final text.

Pending materials include personal photos, a gift QR code, optional music, the officiating minister and any additional entourage names, RSVP deadline, and admin event/guest configuration. No sample music is connected. Removed sample photo/video pages remain absent; legacy aliases are retained where configured.

## RSVP preview and final integration

Live RSVP is disabled. With `rsvpPreviewEnabled` enabled, guests can try a browser-only sample: search Alex Reyes or Jamie Reyes, select the fictional Reyes household, answer attendance for both guests, enter sample contact details, and preview confirmation. No lookup/submission requests are made, no replies are saved, and the preview is labeled throughout. Closing the reply form resets it. Sample content is in `data/rsvp-preview.ts`.

The retained live integration expects a distinct event with slug `oliver-and-precious`, access mode `name_search`, response mode `household`, and this couple's guest list. The owner must provision it manually before enabling `rsvpEnabled`; live mode then takes precedence. Do not reuse another event ID, create records to support the draft, or access credentials/Supabase. Prepare manual SQL/instructions if database work is requested.

All invitation files and fonts remain isolated in this client folder and `public/oliver-and-precious/fonts`. No shared theme, routing configuration, or image settings were changed for the visual redesign.

The love story follows the supplied ivory-paper layout with a mauve wavy ribbon frame, an olive heart-locket image with its lettering removed, and the owner-supplied couple stamp. The current sample story is retained at the owner's request.

Elegant Pinoy accents: the owner's pink-and-sage abaniko reference was regenerated as `assets/design/abaniko-reference.webp` for the love-story stamp row. The opening bunting and countdown garland have been removed. These are static decorative elements; confirmed copy and interactions remain unchanged.


Unused artwork variants, obsolete cover references, and Oliver-specific temporary screenshots/helper scripts were removed. Active source files, the local preview, the isolated type-check configuration, and font documentation remain. Prompt and provenance files were removed at the owner’s request. Historical DESIGN.md notes may name retired source variants. The link-sharing image retains its separate garden JPEG and envelope PNG assets.
