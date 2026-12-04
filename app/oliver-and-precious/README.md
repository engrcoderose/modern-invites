# Oliver & Precious

Route: `/oliver-and-precious`. This client-local invitation uses a seaside envelope opening, continuous vertical scrolling, sticky section navigation, focus handoff, and reduced-motion support. Page-turning controls and horizontal swipe interception have been removed. See `DESIGN.md` for the current visual system and `.impeccable/design.json` for its supplementary metadata.

## Confirmed event and editable content

The wedding is on 18 March 2027. The ceremony begins at 3:00 PM at Cove Garden, Cagayan de Oro. Reception begins at 7:00 PM at Cove Garden (Talisay Pavillion). The countdown uses the ceremony time in the Philippines (UTC+08:00).

- `data/wedding.ts`: names, date, venues, timeline, attire, gifts, sample story, and RSVP switches.
- `data/faqs.ts`: the five supplied guest policies.
- `data/entourage.ts`: confirmed groom's parents Carlos A. Bartolome and Judith E. Bartolome, bride's parents Welver N. Tangunan and Josiebel M. Tangunan, and officiating ministers Pastor Presco C. Estrada Jr. and Pastor Hyre N. Tangonan.

The combined formal attire guide applies to guests and principal sponsors: pastel colors with a touch of Filipiniana for women, and shades of beige barong with black pants for men. The transparent illustration and swatches match this palette. Edit the single group in `attireDetails` in `data/wedding.ts`.

## Current visual theme and sequence

The theme is pastel Filipino garden stationery. The first sequence follows the owner's latest reference: a cleaned version of the supplied Cove Garden seaside screenshot with an 80% olive wash surrounds a lace-trimmed envelope button. Ivory calla lilies replace the upper-left purple flowers, the O&P monogram is impressed into the gold wax seal, and the prompt reads “TAP THE ENVELOPE TO OPEN”. Opening reveals ivory crumpled paper with the supplied calla-lily bouquet at the bottom corners, sage/blush lace accents, a barong-clad groom without glasses, large upright serif names, a small uppercase invitation message, Ecclesiastes 3:11, and the script date. The next section is the live “Counting Down to forever” scene, using a plain white background and an ornate pale plaque. The former script-name/banderita cover and moving-logo morph have been replaced by a guarded fade/zoom envelope transition with a reduced-motion path.

The page order is invitation (`#home`), live countdown (`#save-the-date`), wedding party (`#entourage`), love story (`#our-story`), attire, gifts, FAQs, timeline, venue, RSVP, and the cream thank-you page with pastel lace and pink calla-lily corners (`#with-love`). The later sections retain the established pastel botanical system, with the owner's exact eight palette swatches and dark derived inks. The navigation retains its OP mark.

Anastasia Script carries script date accents and the countdown sentiment. Local OP Instrument Serif carries the couple names, Wedding Party heading, other serif headings, and countdown numerals; local OP Noto Serif carries prose, labels, and controls. All client styles remain scoped in `styles/wedding.css`; ordinary layout remains in Tailwind utilities.

## Artwork

`data/design-media.ts` is the entry point for the reference-led opening, invitation, and countdown artwork:

- `assets/design/cove-seaside-opening.webp`: optimized, ImageGen-cleaned version of the supplied seaside screenshot with browser/Maps controls removed; responsive cover crop at 65% horizontal position.
- `assets/design/calla-lily-envelope.webp`: transparent edited ivory envelope base with lace, lower-right flowers, and a gold wax seal; the O&P lettering is part of the artwork, with recessed gold edges and bevel highlights.
- `assets/design/ivory-paper.webp`: generated low-contrast crumpled ivory paper for the invitation.
- `assets/design/supplied-calla-lilies.webp`: background-extracted supplied watercolor calla-lily/orchid bouquet, reused at the opening, hero corners, attire divider, and FAQ heading.
- `assets/design/lace-upper-left.webp`: optimized supplied lace, mirrored for invitation and gift corners.
- The countdown texture is superseded by a plain white background.
- `assets/design/countdown-plaque-hd.webp`: regenerated high-resolution ornate plaque. Its exterior is transparent and its pale central paper remains opaque.

Other retained artwork:

- `assets/design/wedding-couple-barong.webp`: edited supplied couple illustration with a cream barong, no glasses, and blush/sage accents.
- `assets/design/botanical-corners.webp`: generated ornament retained in later pastel sections.
- `assets/venues/cove-garden-resort.webp`: optimized local copy of the owner-linked Cove Garden photo (Google Maps photo reference `CIHM0ogKEICAgID035TfMQ`), darkened and grainy behind pale ceremony/reception panels.
- `assets/venues/ceremony-pavilion-full.png` and `reception-pavilion-transparent.png`: supplied venue illustrations with their existing light-paper treatment.

The seaside opening remains independent of the pavilion photo in the venue section. Existing optimizer widths and shared 31-day image cache policy remain unchanged. Map links search the supplied venue names; exact map pins are not configured.

## Love story and pending materials

"Our Love Story" follows the invitation and countdown. Its owner-requested sample is clearly labeled for personalization. Replace `story` in `data/wedding.ts` and set `storyIsSample` to false once the couple confirms the final text.

Pending materials include personal photos, a gift QR code, optional music, any additional entourage names, and admin event/guest configuration. The RSVP deadline is February 18, 2027. No sample music is connected. Removed sample photo/video pages remain absent; legacy aliases are retained where configured.

## RSVP preview and final integration

Live RSVP is disabled. With `rsvpPreviewEnabled` enabled, guests can try a browser-only sample: enter Alex Reyes or Jamie Reyes into the initially blank field, select the fictional Reyes household, answer attendance for both guests, enter sample contact details, and preview confirmation. No lookup/submission requests are made, no replies are saved, and the preview is labeled throughout. Closing the reply form resets it. Sample content is in `data/rsvp-preview.ts`.

The retained live integration expects a distinct event with slug `oliver-and-precious`, access mode `name_search`, response mode `household`, and this couple's guest list. The owner must provision it manually before enabling `rsvpEnabled`; live mode then takes precedence. Do not reuse another event ID, create records to support the draft, or access credentials/Supabase. Prepare manual SQL/instructions if database work is requested.

All invitation files and fonts remain isolated in this client folder and `public/oliver-and-precious/fonts`. No shared theme, routing configuration, or image settings were changed for the visual redesign.

The love story follows the supplied ivory-paper layout with a mauve wavy ribbon frame, an olive heart-locket image with its lettering removed, and the owner-supplied couple stamp. The current sample story is retained at the owner's request.

Elegant Pinoy accents: the owner's pink-and-sage abaniko reference was regenerated as `assets/design/abaniko-reference.webp` for the love-story stamp row. The opening bunting and countdown garland have been removed. These are static decorative elements; confirmed copy and interactions remain unchanged.


Unused artwork variants, obsolete cover references, and Oliver-specific temporary screenshots/helper scripts were removed. Active source files, the local preview, the isolated type-check configuration, and font documentation remain. Prompt and provenance files were removed at the owner’s request. Historical DESIGN.md notes may name retired source variants. The link-sharing image retains its separate garden JPEG and envelope PNG assets.


Current revision: countdown, attire, and gifts have white backgrounds. Wedding Party and all displayed names use upright serif type. Parent names use tighter spacing. The attire introduction is two short lines. All five FAQ answers are always visible in a semantic definition list; no accordion interaction remains. The earlier beige/blue attire variants and FAQ lily graphic are superseded.


Latest timeline/location/closing revision: the timeline lists Guest Arrival 2:30 PM, Wedding Ceremony 3:00 PM, Refreshments & Cocktail Hour 5:00 PM, and Reception 7:00 PM, with no extra descriptions. The header layers the supplied calla-lily artwork over a clean bow plaque. Location Guide is visible above the venue cards; the ceremony uses a drawing of the supplied seaside garden, and reception reuses the supplied pavilion sketch. RSVP has a white ground, plain RSVP heading, O&P mark, deadline copy, and full-name instruction/placeholder. Preview mode remains local and clearly labeled. The final cream thank-you page with pastel lace and pink calla-lily corners follows RSVP, uses the reference gratitude copy and Oliver and Precious sign-off, and returns to the actual envelope screen. Its QR placeholder is replaced automatically when the owner supplies gifts.registryQr in data/wedding.ts; no sample QR is shown.

The opening now layers the approved realistic O&P wax seal over the envelope's original stamp. The source is assets/design/o-and-p-realistic-wax-seal.png; the website statically imports its transparent 384px WebP derivative. The cutout is 21% of the envelope width, centered at 49.2% horizontally and 67.6% vertically, fully covering the old stamp. Opening readiness includes this image, with the same non-blocking image-error fallback as the other opening assets.

Latest opening/hero/Wedding Party revision: the cover shows OLIVER & PRECIOUS and 03.18.27 above the envelope, with a smaller 10px/11px opening prompt. Its size adapts to short screens. The hero uses OLIVER and PRECIOUS, the Together with our families caption, and closer verse/reference spacing. The original olive outlined calla lilies remain at the lower corners. The colored pastel calla lilies (assets/design/hero-calla-pastel.webp) replace the upper lace corners only. Both pairs retain the existing decorative motion and responsive sizing.

WEDDING PARTY is uppercase. Matching decorative cartoon portraits sit above The Groom and The Bride; full names remain here. Names use closer line spacing. Each parent's name stays on one line, with the parent groups stacking below 380px rather than shrinking the text. The corner florals now have green foliage, with ivory flowers retained. Officiating ministers are Pastor Porferio E. Lagunday Jr., Pastor Presco C. Estrada Jr., and Pastor Hyre N. Tangonan. New artwork is client-local, statically imported transparent WebP. Mobile (320px/390px), tablet, desktop and short-screen opening checks passed; no live RSVP/data access was used.

Final-page corner update: the two upper lace corners are replaced with outlined calla lilies using the existing hero outline asset. The left remains pastel sage and the right remains pastel pink. Cream background, lower pink bouquets, QR placeholder and thank-you details stay unchanged.
