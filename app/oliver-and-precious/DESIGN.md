---
name: Oliver & Precious
description: A seaside wax-stamped envelope opens into calla-lily stationery, clear serif names, and a white countdown scene.
colors:
  butter: "#fff3b0"
  blush: "#e7bcc1"
  celery: "#cece9a"
  sage: "#b8bb96"
  lavender: "#b5b0f0"
  peach: "#d49c8b"
  mauve: "#c89ab1"
  plum: "#7b6b7d"
  paper: "#fffaf1"
  invitation-ivory: "#f8f7eb"
  invitation-ink: "#4d5f19"
  ink: "#40333d"
  muted: "#473740"
  rose-ink: "#503444"
  olive-ink: "#3b412e"
  line: "#a58f94"
  pink-rule: "#b48b9b"
  button-hover: "#513144"
typography:
  invitation-names:
    fontFamily: "OP Instrument Serif, Georgia, serif"
    fontSize: "clamp(32px, 5.2vw, 62px)"
    fontWeight: 400
    lineHeight: 1.12
  countdown-heading:
    fontFamily: "Anastasia Script, cursive"
    fontSize: "clamp(22px, 4.5vw, 50px)"
    fontWeight: 400
    lineHeight: 1.15
  countdown-number:
    fontFamily: "OP Instrument Serif, Georgia, serif"
    fontSize: "clamp(30px, 6.6vw, 84px)"
    fontWeight: 400
  section-heading:
    fontFamily: "OP Instrument Serif, Georgia, serif"
    fontSize: "clamp(44px, 5.8vw, 72px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "OP Noto Serif, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "OP Noto Serif, Georgia, serif"
    fontSize: "12px"
    letterSpacing: "0.09em"
    lineHeight: 1.7
rounded:
  field: "12px"
  button: "14px"
  plaque: "16px"
  paper-card: "24px"
  venue-panel: "32px"
  pill: "999px"
spacing:
  tight: "8px"
  field: "12px"
  standard: "16px"
  group: "24px"
  section-mobile: "64px"
  section-desktop: "80px"
components:
  button-primary:
    backgroundColor: "{colors.rose-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
  button-outline:
    textColor: "{colors.rose-ink}"
    rounded: "{rounded.button}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px"
  rsvp-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper-card}"
    padding: "30px 35px"
  venue-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.venue-panel}"
    padding: "32px 20px"
---

# Design System: Oliver & Precious

## Overview

**Creative North Star: "Pastel Filipino Garden Stationery"**

The invitation now begins inside the owner's watercolor garden, with a floral lace-trimmed envelope as the Open control. Opening reveals ivory crumpled paper, the supplied transparent couple drawing, olive script names, and gumamela flowers at the lower corners. A pink/mauve lace scene with an ornate pale plaque follows immediately, carrying the live wedding countdown.

The garden opening, invitation, and countdown are the reference-led first sequence. The remaining invitation keeps its established pastel botanical stationery system, confirmed content, and scrolling interactions. This system belongs only to `/oliver-and-precious`; the repository's marketing identity stays separate. The supplied venue photograph remains darkened and grainy behind pale panels so the location stays recognizable while guests can read the details.

**Key Characteristics:**
- A watercolor garden and floral envelope introduce the invitation.
- Ivory paper and gumamela frame the transparent couple drawing and olive names.
- Supplied lace corners and an ornate plaque support the live countdown.
- Pastel surfaces, botanical accents, expressive headings, and dark readable inks continue through later sections.
- Continuous scrolling and sticky navigation follow a guarded opening transition.

## Colors

The owner's eight supplied pastel swatches remain the palette authority for recurring surfaces. The first invitation and countdown add the observed ivory and olive-ink roles recorded in the frontmatter; photographic and illustrated artwork carries its own natural colors.

### Primary
- **Invitation ink:** olive script names, date, countdown heading, numerals, and labels.
- **Rose ink:** later section headings, primary controls, and keyboard focus.
- **Sage and butter:** supporting pastel stationery grounds in later sections.

### Secondary
- **Blush, celery, and lavender:** established story, party, timeline, FAQ, and RSVP surfaces.
- **Mauve:** the countdown scene behind its pale plaque, lace corners, and subtle supplied texture.
- **Peach and plum:** supporting palette accents and quiet decorative treatment.

### Neutral
- **Invitation ivory:** the home section's base beneath its quiet crumpled-paper texture.
- **Paper:** navigation, forms, and ceremony panel.
- **Ink, muted, and olive ink:** readable prose, names, labels, and event details.
- **Line and pink rule:** borders and dividers.

**The Confirmed Attire Rule.** The attire guide requests beige and light brown semi-formal outfits for guests, and formal outfits in shades of blue for principal sponsors. Preserve these confirmed instructions during visual refinements.

## Typography

**Display Font:** Anastasia Script, loaded locally through Next.js, for the invitation's formal names, script date, and countdown heading.
**Headline Font:** OP Instrument Serif with Georgia/serif fallbacks for section titles, venue names, and countdown numerals.
**Body Font:** OP Noto Serif with Georgia/serif fallbacks for prose, labels, forms, and controls.

The opening is image-led and does not display the former script-name cover or banderitas. Script begins on the invitation itself and returns in “Counting Down to forever”; the live timer remains legible serif numerals.

- Formal names use the invitation-names scale in the frontmatter, switching to `clamp(27px, 7vw, 36px)` at the mobile breakpoint.
- Countdown heading and numeral roles use their own fluid scales from the frontmatter. Countdown labels use `clamp(8px, 1.25vw, 14px)`.
- Later section headings retain the section-heading scale; at the mobile breakpoint they use `clamp(42px, 11vw, 56px)`.
- General body copy uses the frontmatter role, changing to 15px with 1.8 line height on mobile. Story prose is constrained to a 580px reading width.
- General labels use uppercase Noto Serif with restrained tracking. Names and detail groups remain readable serif text.

**The Three Voices Rule.** Script carries the couple and countdown sentiment, Instrument Serif carries headings and numerals, and Noto Serif carries information and interaction.

## Layout

After the full-screen opening, the sequence is invitation (`#home`), countdown (`#save-the-date`), love story, venue, timeline, wedding party, finer details, gifts, FAQs, RSVP, and closing message (`#with-love`). The closing message is separate from the countdown and remains after RSVP.

Sections stay mounted in natural document order and may grow beyond a viewport. Most desktop sections have a minimum height of the viewport minus the 70px header; mobile uses the viewport minus a 60px header. The countdown instead has minimum heights of 340px, 480px from the small breakpoint, and 620px from the large breakpoint. Anchor offsets match the sticky header heights.

The envelope button is constrained to `min(80vw, 480px)`. The countdown plaque is at most 920px wide, with its heading and timer centered over its opaque pale field; lace is confined to opposing scene corners. Invitation paper fills its section while gumamela stays at the lower corners. Content generally uses a 950px maximum width. Venue panels form two columns above 700px and stack below it; desktop navigation becomes a compact menu at 1000px. Ordinary layout and responsive rules remain Tailwind utilities in JSX.

## Elevation & Depth

The envelope's generated paper, lace, flowers, and wax seal supply the opening's material detail. A soft CSS drop shadow separates it from the watercolor garden. Ivory crumples give the invitation tactile depth without a surrounding card. The ornate countdown plaque and real lace artwork carry their own dimension over a faint texture. Later pastel grounds and cream inset paper continue the established layering.

- Envelope: `drop-shadow(0 14px 24px #1f2a1840)`.
- Venue panels: `0 10px 28px #13221324`.
- RSVP paper: `0 12px 32px #65463b16`.
- Dialog: `0 24px 70px #40333d33`, with a dimmed backdrop.

## Shapes

The opening's primary silhouette is the closed landscape envelope with its pointed flap and gold seal. The home invitation is an open paper field, without the former oval monogram enclosure or dotted cover border. The countdown uses its supplied organic plaque silhouette, with external white removed while its central paper stays opaque. Later panels keep their established soft corners and rounded controls; ornamental borders remain non-interactive artwork.

## Components

### Seaside opening

A cleaned version of the supplied Cove Garden seaside screenshot fills the viewport beneath the existing 80% olive wash. The image button shows an ivory lace-trimmed envelope with calla lilies at upper left and an O&P monogram impressed into its gold wax seal. “TAP THE ENVELOPE TO OPEN” sits below it. The control waits for critical imagery and font readiness, handles image failure, guards repeated activation, and supports keyboard activation. The envelope lifts and gently enlarges while it fades; the seaside then fades to the already mounted invitation. Reduced motion uses short fades without spatial movement. The former moving-logo morph is no longer used.

### Ivory invitation artwork

The supplied transparent couple drawing sits above the formal names and confirmed message/date. Generated low-contrast crumpled paper covers the section, while supplied gumamela artwork occupies the two bottom corners. The illustration reserves its square frame and dimensions; decorative layers cannot intercept input.

### Countdown scene

Immediately after the invitation, the mauve scene uses the supplied speckled background at 0.22 opacity and the background-removed pale plaque. The former corner laces are removed. “Counting Down to forever” and the four live units sit over the plaque. The countdown still derives from the confirmed ceremony timestamp and does not announce second-by-second updates to screen readers.

### Love story stationery

The love story uses the ivory paper texture, a script rose heading, olive heart-locket artwork with its lettering removed, a flexible mauve wavy ribbon frame with corner bows, and the owner-supplied couple stamp. The frame grows with the copy; text remains selectable and readable. The current sample story and its notice stay unchanged until the owner supplies final copy. White artwork backgrounds blend with the paper rather than replacing it with a flat panel.

### Buttons and fields

Later primary buttons use rose ink on paper-colored text, rounded corners, a darker hover, and a visible focus outline. Outline actions keep the paper feel. Fields use cream paper, a quiet border, rounded corners, and readable text. Error, disabled, loading, and preview notices remain functional states.

### Navigation

A cream sticky header carries the OP mark, date, and section links. Its RSVP link uses a blush pill. The mobile menu retains semantic links and supports closing with Escape. Anchors scroll to and focus their destination without intercepting normal document scrolling.

### Venue and RSVP paper

Warm ivory panels retain ceremony/reception details over the supplied darkened Cove Garden photo. The existing venue illustrations keep their darker treatment on light paper. A slightly rotated butter plaque still introduces the cream RSVP form; its browser-only sample notice remains visible.

### Pinoy paper accents

A small pink-and-sage abaniko, regenerated from the owner's thumbnail, accents the love-story stamp row. The garden opening and countdown have no hanging garlands. These static decorations are hidden from assistive technology, stay outside text areas, and use the existing pastel palette.

## Do's and Don'ts

### Do:
- **Do** preserve the garden, envelope, ivory invitation, and patterned countdown sequence from the supplied reference.
- **Do** use the supplied pastel swatches for later surfaces and keep dark text readable over paper or plaques.
- **Do** retain the supplied couple drawing, venue photo, gumamela, lace, and confirmed event content.
- **Do** preserve transparent asset edges and the countdown plaque's opaque center.
- **Do** keep client styling and assets inside the invitation's own folders.
- **Do** respect reduced motion and maintain visible keyboard focus.

### Don't:
- **Don't** restore the superseded script-name/banderita cover or moving-logo morph.
- **Don't** move the live countdown back to the closing section or duplicate it there.
- **Don't** restore page-turning or an oval monogram enclosure around the names.
- **Don't** represent the sample love story or RSVP preview as confirmed or persisted guest data.
- **Don't** apply the root marketing theme to this client invitation.

### Attire guide refinement

The attire section uses a pale lilac surface (#ebe2f9), supplied floral lace at 0.14 opacity fading downward, and mirrored floral corners. Two illustrated outfit guides sit side by side on desktop and stack on mobile: the supplied beige/light brown reference for semi-formal guests, and a matching generated blue formal guide for principal sponsors. Each illustration includes matching color swatches. The previous pastel photo reference is superseded. The current transparent sponsor artwork is assets/design/attire-sponsors-transparent.webp.

The guest and sponsor illustrations now use actual transparent WebP cutouts, keeping the lilac background visible around the figures and swatches without blending or altering clothing colors.

### Timeline and section order

Primary flow: hero, countdown, wedding party, love story, attire guide, gift note, FAQs, timeline, RSVP. Existing venue details sit immediately after Timeline, and a compact ivory footer follows RSVP. The timeline uses the supplied pink/green striped background with yellow flowers, floral bow header and mint/olive oval frame. Event content remains live HTML in a semantic ordered list, with responsive text sizing and a content-driven frame. The oval uses its natural aspect ratio as a starting size and grows vertically only when the event list needs more room on narrow screens.

The former full-height yellow closing section is replaced by a semantic footer with the couple’s names, wedding date and a keyboard-accessible Back to top button. The existing #with-love anchor now targets this footer.

### FAQ stationery

The FAQs follow the supplied sage-green reference (#dfe1ba): a single script Frequently Asked Questions heading, ivory lilies beneath it, and centered questions with answers collapsed initially. Each native details/summary disclosure supports tapping and keyboard operation, with a rotating chevron. The former enclosing lace frame is removed. A single generated continuous sage/ivory lace strip spans each edge, positioned at -top-3 and -bottom-3. The previous repeated vertical ribbon is superseded. The lily cutout preserves the illustration and signature with genuine transparency. All five confirmed answers remain unchanged. Mobile and desktop layouts use flexible height and readable body text.

### Wedding Party refresh

The Wedding Party replaces the flat celery surface with pale blush (#f9e9e7), a translucent ivory paper texture, floral corners, and a script heading. Confirmed names and roles remain unchanged.

### Scroll motion

The opening keeps its existing envelope handoff and hero copy sequence; the couple illustration now gains an image entrance after the cover is gone. After opening, section observers introduce headings with a small upward reveal and bounded clipping, text groups with short fade-and-rise movement, and artwork with gentle fades. Images gain a gentle 4% scale, 10px upward drift and bounded mask entrance. Reveals are triggered just before entering the viewport, run once per mounted element, and stagger by at most 400ms. CSS individual translate preserves existing image mirroring and rotation. Decorative opacity settles back to its original value. FAQ rows remain native disclosures, and RSVP labels/buttons use short fades without moving inputs. A scoped mutation observer registers newly mounted RSVP states once. Footer copy also reveals on arrival. Content is visible by default; reduced-motion preferences skip observer effects and disable the reveal animations. Observers disconnect during cleanup and no continuous scroll listener or new dependency is used.

Paper and venue backgrounds now use small CSS scroll-timeline parallax tied to their section rather than an overflow-clipped image wrapper. A 5% overscan prevents exposed edges; vertical travel is limited to ±0.8% of image height. Unsupported browsers and reduced-motion mode retain static backgrounds. No continuous JavaScript scroll handler is needed. Controls fade from a visible opacity so navigation and forms remain usable during entrances.

Scroll reveal pacing is deliberately slower: text 1.6s, headings 1.9s, images 2.3s, decorative fades 2.2s, and controls 0.85s. Siblings stagger in 100ms steps up to 400ms.

The selected venue sketches, gift-box illustration, hero couple, hero lace/gumamela, and four Wedding Party flower corners use a 2.6-second entrance followed by a gentle 4px float over a 10-second cycle. Entrances run once per mount. The float pauses outside the viewport and when the document is hidden, preserves existing mirrored/rotated artwork, and is disabled for reduced motion. Other imagery retains its existing reveal behavior.

Opening revision: the supplied Cove Garden seaside screenshot replaces the swan pond. ImageGen removed the browser/Maps overlays; the optimized WebP uses a static import and a responsive cover crop at 65% horizontal position. No rotation is needed. The olive wash remains #4d5f19 at 80% opacity. The envelope's upper-left flowers are now calla lilies; the seal carries a recessed O&P impression with wax-colored bevels and inner shadows. Its prompt is uppercase. The existing opening handoff and reduced-motion behavior are preserved.

### Current supplied revisions — 3 December 2026

These changes supersede the earlier script-name, colored-countdown, split-attire and collapsible-FAQ descriptions above.

- The supplied watercolor calla-lily/orchid bouquet is background-extracted as one transparent asset, reused on the envelope, at the hero corners, in the attire divider, and beneath the FAQ heading. The envelope base retains the recessed O&P wax stamp and lower-right flowers. Opening waits for the added flower image and preserves the existing failure fallback and handoff.
- The hero and footer names use upright OP Instrument Serif at clamp(32px, 5.2vw, 62px). The hero's invitation message and short Ecclesiastes 3:11 quotation/reference are small uppercase serif text. The script date remains. Sage and blush lace corners provide the requested pastel accents.
- The couple illustration retains its drawing style but the groom now wears an embroidered cream barong without glasses; blush/sage accents appear in the bouquet and hair flowers.
- Countdown, attire and gifts have plain white grounds. The countdown texture and gift paper texture are removed from those sections.
- Wedding Party uses an upright serif heading and names, title-case role labels, and compact parent-name spacing. Confirmed ministers are Pastor Presco C. Estrada Jr. and Pastor Hyre N. Tangonan.
- The Finer Details has a two-line introduction and one formal guide for Guests & Principal Sponsors. Women: pastel colors with a touch of Filipiniana. Men: shades of beige barong with black pants. The transparent illustration shows blush/sage gowns and beige barong with black trousers; it replaces the separate beige guest/blue sponsor images.
- All five existing FAQ answers remain unchanged and visible in a semantic definition list. Disclosure controls, chevrons and the obsolete disclosure styles are removed. Scroll reveals target each complete question/answer group.

### Timeline, location, RSVP and final page revisions

The timeline header uses an ivory plaque with the pink bow removed, retaining the supplied calla-lily cutout at each side. The current heading is OUR TIMELINE in upright Instrument Serif. The list contains four times/titles: 2:30 PM Guest Arrival, 3:00 PM Wedding Ceremony, 5:00 PM Refreshments & Cocktail Hour, and 7:00 PM Reception. Times remain semibold (600); event titles are regular weight (400). Descriptions and end-time ranges are removed; the striped backdrop and oval remain. The current plaque asset is timeline-plain-plaque.webp, a transparent 1080×449 WebP. Mobile and desktop layouts were verified.

Location Guide is the section header above both ivory venue cards: Location uses Anastasia Script and GUIDE uses upright Instrument Serif, stacked in white (#fff) for visibility on the dark photo background. The former dashed outer boundary and its radius styles are removed. Ceremony artwork is a fine line drawing of the supplied seaside lawn photo; reception reuses the original pavilion sketch. The superseded second reception building is no longer referenced. Map destinations remain unchanged. Mobile and desktop heading placement, card clearance and boundary removal were verified.

RSVP uses a white ground, existing pale lace/floral decor, a plain serif RSVP heading, and an ivory card containing the O&P mark and the February 18, 2027 deadline. The name field starts blank. Its full instruction sits above a short placeholder so narrow screens do not clip it. The existing browser-only sample mode remains explicitly labeled, and live mode remains disabled. Preview notices are condensed, not hidden; sample names and synthetic submission behavior remain in the existing preview module.

The #with-love footer is now a full white thank-you page immediately after RSVP, with QR space, the reference gratitude/gift/future messages, With Love, OLIVER AND PRECIOUS, the wedding date, and Back to envelope. No third-party reference QR is reused. With gifts.registryQr unset, a text placeholder states that the code will be shared later. The return button removes the hash, resets scroll, hides and inerts the invitation, remounts the guarded opening screen, and focuses it. The invitation can then be reopened normally.

Latest seal: the realistic gold cutout now uses the invitation's interlocking O&P monogram, rendered in gold inside the existing laurel wreath. The transparent 384px o-and-p-interlocking-wax-seal.webp is statically imported and layered at the existing stamp center (49.2%, 67.6%), at 21% of envelope width to cover the baked-in seal. The cover waits for its load/error before revealing. It moves and fades with the existing envelope button. Mobile/desktop alignment, image loading and keyboard opening were checked; no browser console errors appeared. The earlier standalone italic-letter seal is superseded.

Latest hero flower placement (corrected): the original olive outlined calla lilies remain at both lower corners, using hero-calla-outline.webp as an alpha mask at 0.85 opacity. The pastel blush/lavender/ivory calla-lily artwork replaces the lace at both upper corners only. Both pairs retain flexible mobile widths and 220px/280px tablet/desktop widths. The upper flowers use op-invitation-pastel reveal hooks; lower outlines retain op-invitation-calla. No hero lace remains. Other sections' lace is unchanged.

Hero lace color refinement: both upper lace corners now render at full opacity for clearer pastel color. Left sage is #92ba88 and right blush pink is #e69bb7. Artwork dimensions, masks, placement and motion remain the same. Mobile and desktop layouts were checked.

The Finer Details heading now uses upright OP Instrument Serif instead of Anastasia Script, matching the non-cursive display direction. Its responsive scale and existing color are retained; mobile and desktop layouts were checked.

Attire wording update: a smaller upright ATTIRE GUIDE subtitle is grouped below The Finer Details. The introduction now follows the owner's supplied two-sentence invitation to celebrate in style and follow the wedding palette; its measure is capped at 640px and wraps naturally on mobile. The section reads For Guests & Principal Sponsors / Formal. For Women: Filipiniana introduces Pastel shades with Filipiniana touches; For Men introduces Classic beige barong with black trousers. Existing white stationery, lace, calla lilies and formal-attire illustration remain. Mobile/desktop text clearance and wrapping were checked.

The Wedding Timeline header now uses the supplied pink calla-lily bouquet on both sides of the ivory bow plaque, replacing the white bouquet in this header only. The background-extracted transparent asset is assets/design/timeline-pink-calla-lilies.webp. Responsive sizing, mirrored placement, timeline text and other section flowers are preserved. Mobile and desktop title clearance were checked.

RSVP color refinement: the card uses pastel sage #dce7cf, dark green ink #33432d, olive buttons #4a613b with #35492c hover, and a rounded ivory #fffaf5 search input with sage border and clear focus treatment. The outer RSVP section remains white. A tall hand-painted border of three white-and-green calla lilies runs along the left edge, replacing the former two corner bouquets. The transparent rsvp-calla-lily-border.webp uses the owner's reference arrangement and current ivory/sage/olive palette. Artwork widths are 52px below 380px, 66px on other phones, and 106px from 640px. Responsive card padding reserves a separate strip for it, keeping the logo, copy and form clear. The interlocking O&P mark is centered within the content column. RSVP uses a larger Anastasia Script heading (60–76px). Introductory copy uses closer 1.45 leading, with a separate semibold deadline at 18px mobile/22px desktop. Search-field styling is shared by preview, live and unavailable states through rsvp-form-styles.ts. Narrow/mobile/desktop layouts, image loading and local sample lookup were checked. RSVP behavior and preview labeling remain unchanged.

The final thank-you page has a white background with no upper-corner decorations. Both lower corners now use the owner's new broad-leaf watercolor calla-lily artwork, extracted on transparency as closing-calla-lilies.webp (480×471). This replaces the previous orchid/calla bouquet on this page only. THANK YOU! is uppercase upright serif, and the signature uses two explicit lines: OLIVER AND / PRECIOUS. The wedding date is removed from this page. QR space, gratitude copy, sign-off and Back to envelope behavior remain unchanged. Decorative flowers stay behind the content at 100px mobile, 150px tablet and 180px desktop, with appropriate responsive image sizes. Mobile/desktop loading and text/flower clearance were checked.

The countdown scene now uses the client-local off-white tone #fcfaf4, replacing its pure white ground. The ornate plaque, typography, timing and responsive layout are unchanged. Mobile and desktop color/layout were checked.

Gift Note cleanup: its background is pure white and the upper-left/lower-right lace corners are removed. The sentence announcing a future gift QR code is no longer displayed in this section. The original gift-box illustration, Gift NOTE lettering, contribution message and heart ornament remain. The final thank-you page still uses its separate QR placeholder. Mobile and desktop text placement, white surface and absence of lace/QR announcement were verified.

FAQ title refinement: The / FAQS is stacked on two lines in upright Instrument Serif at 44–58px with 1.05 leading. Olive ink, sage ground, lace trims, calla lilies and the approved questions/answers remain unchanged. Both mobile and desktop rendering were verified.

Latest RSVP artwork override: the tall three-flower border described earlier is superseded by a mirrored pair of the broad-leaf watercolor calla lilies used on the closing page (closing-calla-lilies.webp). They frame the upper-left and upper-right sides at 64px below 380px, 84px on other phones, and 128px from 640px. The artwork wrapper allows visible overflow, with each flower positioned 20px beyond its card edge on phones and 32px from 640px. Symmetrical horizontal card padding keeps the logo and form centered. Both sections reuse one statically imported transparent asset. 320px/390px mobile and desktop image loading, logo/form clearance and absence of horizontal overflow were verified.

The former pastel pink hero lace corners are superseded by the colored calla lilies described above. Thank-you page lace colors remain as previously designed.

The opening now displays upright uppercase OLIVER & PRECIOUS and 03.18.27 above the envelope. The prompt is reduced to 10px mobile and 11px desktop, with envelope sizing constrained by viewport height and a compact short-screen arrangement. Heading/date fade with the existing envelope sequence; font readiness includes Instrument Serif. The existing opening guard, book inert state, keyboard entry, reduced-motion path and return flow are retained.

The invitation logo is an interlocking O&P vector monogram based on the owner's high-contrast serif reference. A round O overlaps a fine P bowl and serif stem, with an ampersand tucked beneath. Its original outlined paths use the existing olive #5a6946 and require no runtime font. It replaces the earlier inline-looking italic initials in the existing 46px header frame and the RSVP card (112px mobile/128px desktop). SVG intrinsic ratio is 320:280. The separate realistic gold wax seal is preserved. Both logo placements were checked on mobile and desktop without missing assets, horizontal overflow or browser console errors.

The hero displays short uppercase names, followed by Together with our families and the existing invitation sentence. Verse/reference leading is tightened to 1.45 without the former extra reference margin. Full names remain in Wedding Party. Its heading is uppercase, and matching charcoal/crayon cartoon portraits sit above the groom/bride labels. Green sage/olive leaves replace brown foliage in the four ivory flower corners. Name leading is 1.25 with smaller row gaps; parents retain one line per name and stack their groups below 380px. The added minister is Pastor Porferio E. Lagunday Jr.; Pastor Presco C. Estrada Jr. and Pastor Hyre N. Tangonan remain. Mobile/tablet/desktop and a 400px-high opening were verified, with no horizontal overflow, missing new assets or browser console errors.
