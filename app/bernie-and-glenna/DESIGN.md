---
name: Bernie & Glenna
description: A romantic sage and silver passport to forever.
colors:
  paper: "#f4f6f1"
  ink: "#30483d"
  sage: "#a8b7a0"
  deep-sage: "#435d4e"
  line: "#bdc7b9"
  silver: "#dce1df"
  cover-stage: "#b1bea9"
  hero-sage: "#a0b18c"
  passport-ink: "#252b27"
  passport-heading: "#657843"
  passport: "#526b55"
  boarding-paper: "#edf1e8"
  ticket-stub: "#d7e0d0"
  entourage-paper: "#e4eadf"
  rsvp-stage: "#e8e7da"
  rsvp-paper: "#fffef9"
  rsvp-strip: "#f0f1e9"
  rsvp-start: "#e4eadf"
  rsvp-start-hover: "#d4dfcd"
  rsvp-perforation: "#959f8d"
  rsvp-input: "#f7f8f3"
  rsvp-input-border: "#a7b49e"
  preview-note: "#e8eee2"
  primary-hover: "#304b3b"
  countdown-paper: "#f7f4e6"
  countdown-ink: "#62694f"
  countdown-heading: "#262d23"
  countdown-hover: "#627341"
  countdown-plane: "#7b8e56"
  dress-code-ink: "#4d6035"
  dress-code-heading: "#62773e"
  dress-code-route: "#819654"
  postcard-stage: "#dfe6d7"
  postcard-paper: "#faf8ee"
  postcard-print: "#fffdf6"
  postcard-postage: "#74866a"
typography:
  postcard-message:
    fontFamily: "var(--font-bg-script), cursive"
    fontSize: "clamp(2.1rem, 6vw, 3.8rem)"
    lineHeight: 1
  postcard-names:
    fontFamily: "var(--font-bg-script), cursive"
    fontSize: "clamp(1.5rem, 4.5vw, 2.6rem)"
    lineHeight: 1.5
  dress-code-lead:
    fontFamily: "Georgia, serif"
    fontSize: "clamp(1.1rem, 3vw, 1.35rem)"
    lineHeight: 1
  dress-code-title:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(1.9rem, 4.5vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.05
  dress-code-attire:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2.6rem, 6vw, 3.3rem)"
    fontWeight: 400
    lineHeight: 1.15
  dress-code-copy:
    fontFamily: "Georgia, serif"
    fontSize: "14px"
    lineHeight: 1.6
    letterSpacing: "0.07em"
  display:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2.65rem, 11cqw, 3.85rem)"
    fontWeight: 400
    lineHeight: 1.2
  passport-heading:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(1.75rem, 7cqw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.3
  passport-detail:
    fontFamily: "Courier New, monospace"
    fontSize: "clamp(0.75rem, 2.4cqw, 0.875rem)"
    lineHeight: 1.35
  countdown-heading:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2.9rem, 7vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.2
  countdown-number:
    fontFamily: "Georgia, serif"
    fontSize: "clamp(1.7rem, 6.3cqw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1
  cover-display:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(3.3rem, 12vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 0.95
  headline:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2.7rem, 5vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2.25rem, 4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.2
  rsvp-heading:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2.2rem, 6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.2
  rsvp-title:
    fontFamily: "Imperial Script, cursive"
    fontSize: "clamp(2rem, 4vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  label:
    fontSize: "13px"
    letterSpacing: "0.18em"
rounded:
  control: "2px"
  rsvp-control: "3px"
  rsvp-header: "18px 18px 14px 14px"
  rsvp-panel: "14px"
  boarding-pass: "5px"
  passport: "5px 20px 20px 5px"
  passport-sheet: "22px"
  circle: "50%"
spacing:
  control-inline: "16px"
  control-block: "12px"
  gutter: "24px"
  gutter-desktop: "48px"
  section: "80px"
  section-desktop: "112px"
components:
  farewell-postcard:
    backgroundColor: "{colors.postcard-paper}"
    textColor: "{colors.deep-sage}"
    padding: "20px 20px 24px"
  button-silver:
    backgroundColor: "linear-gradient(115deg, #c3cbc8, #f2f4f0 45%, #c8d0cb)"
    textColor: "#2f4637"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  button-calendar:
    backgroundColor: "transparent"
    textColor: "{colors.countdown-heading}"
    typography: "{typography.countdown-heading}"
    padding: "0 16px"
  button-calendar-hover:
    textColor: "{colors.countdown-hover}"
  rsvp-input:
    backgroundColor: "{colors.rsvp-input}"
    textColor: "{colors.ink}"
    rounded: "{rounded.rsvp-control}"
    padding: "12px"
  rsvp-form-panel:
    backgroundColor: "{colors.rsvp-paper}"
    rounded: "{rounded.rsvp-panel}"
    padding: "28px 20px"
  rsvp-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  rsvp-primary:
    backgroundColor: "{colors.deep-sage}"
    textColor: "{colors.rsvp-paper}"
    rounded: "{rounded.rsvp-control}"
    padding: "12px 24px"
  boarding-pass:
    backgroundColor: "{colors.boarding-paper}"
    rounded: "{rounded.boarding-pass}"
---

# Design System: Bernie & Glenna

## Overview

**Creative North Star: "A passport to forever"**

The client's romantic passport and travel theme takes its cue from Australia to the Philippines. Sage bookcloth, silver foil, cool paper, script names and destination stamps create a keepsake invitation. The current draft is code-led and grounded in the supplied questionnaire. The hero follows the user's December 3 passport reference and five supplied paper/stamp assets. The separately requested countdown redesign adds pale travel-stamp paper and a supplied boarding-ticket image. The RSVP follows the supplied boarding-pass reference as a centered vertical ticket in the existing sage palette, using the native preview form.

The passport cover introduces the experience; paper sections carry the practical information. Travel geometry recurs through dashed routes, a perforated boarding pass and a destination stamp. This system belongs only to this client and does not define the marketing site or other invitations.

**Key Characteristics:**
- Sage and silver keepsake materials.
- Expressive script names with restrained serif headings.
- Paper sections with generous spacing and fine rules.
- Travel motifs tied to the confirmed destination.
- Clear, accessible guest actions and honest preview states.

## Colors

Muted greens supply the structure while cool paper and silver keep the invitation light.

### Primary
- **Deep Sage:** primary reply action, form accent and route rules.
- **Passport Sage:** bookcloth cover with light silver linework.
- **Soft Sage:** an incumbent muted green in the client palette. The revised attire guide uses Hero Sage for its sage-green swatch and separating strips.
- **Hero Sage:** the passport hero's surrounding field; passport ink and a muted green heading keep the document legible.

### Secondary
- **Silver Foil:** fine cover frame and metallic button highlights. The silver treatment uses gradients rather than a flat grey fill alone.

### Neutral
- **Cool Paper:** main reading surface; the RSVP uses its own warm-white paper token.
- **Green Ink:** primary text.
- **Sage Rule:** section dividers and navigation border.
- **Boarding Paper / Ticket Stub:** itinerary body and detachable visual stub.
- **Entourage Paper:** section differentiation without floating cards.
- **RSVP Stage / Paper / Strip:** warm-grey outer field, warm-white ticket panels and pale metadata strips. Deep Sage carries the header and submit action; the preview notice has its own pale green fill.
- **Preview Note:** explicit RSVP draft notice.
- **Countdown Paper:** warm pale surface behind the repeated travel stamps. Countdown Ink carries the ticket text; Countdown Heading and Countdown Hover define the script calendar action, with Countdown Plane above it.
- **Dress-code Ink / Heading / Route:** olive text, ticket heading and decorative flight paths on the existing Entourage Paper surface; Hero Sage strips distinguish the guide from the preceding entourage.

**The Material Rule.** Use the existing green paper family for section separation and reserve silver gradients for the cover action and attire swatch.

## Typography

**Display Font:** local Imperial Script, with cursive fallback.
**Heading Font:** local Instrument Serif, with Georgia and serif fallback.
**Body Font:** inherited root Inter, with Arial and sans-serif fallback.
**Passport Fonts:** Georgia for the curved introduction and document title; Courier New for uppercase metadata and the decorative machine-readable line.

Script carries the couple's names, countdown calendar heading and closing sentiment. Instrument Serif gives event details and headings a literary tone. Inter keeps navigation, instructions, fields and supporting copy readable. The client reuses existing local font resources through scoped font variables; it does not add a global font theme.

### Hierarchy
- **Dress-code title:** uppercase Georgia “The” above Imperial Script “Dress code” in the supplied ticket. The separate “Semi-formal” line uses the dress-code attire scale; the uppercase explanation uses the readable Georgia copy scale. Colour labels remain 14px inherited body text.
- **Display:** centered hero names on one line where space permits, using the container-relative frontmatter scale and 1.2 line height.
- **Cover Display:** compact script names within the passport.
- **Countdown heading:** Imperial Script “Save the Date” doubles as the calendar-download button.
- **Countdown numbers:** Georgia tabular numerals with colon separators, using the container-relative frontmatter scale; labels use `clamp(0.65rem, 1.7cqw, 0.875rem)`.
- **Headline:** balanced section titles in the frontmatter's fluid scale.
- **RSVP heading:** bold uppercase Inter “Boarding pass,” with the frontmatter tracking and fluid size; the form and summary titles use the separate Instrument Serif RSVP title scale.
- **Title:** venue headings. Supporting venue names use 26px and entourage names use 23px.
- **Body:** normal copy; supporting labels and instructions commonly use 14px.
- **Passport detail:** uppercase Courier New, with 0.78em green labels and wrap-safe values. The time-zone annotation uses 0.8em and natural case.
- **Label:** uppercase opening-cover label; hero metadata labels use 0.78em Courier New with 0.08em tracking.

**The Readable Detail Rule.** Keep essential instructions, form labels and long copy out of the decorative script.

## Layout

The page uses mobile-first Tailwind layout utilities. Main sections cap at 1152px, with 24px mobile gutters and 48px desktop gutters where specified. Standard sections use 80px vertical padding, increasing to 112px from 768px. Entourage caps at 896px. The RSVP remains a centered, single-column 560px ticket at every breakpoint. Smaller text and countdown containers narrow the reading measure.

At 768px, navigation switches to desktop links and the itinerary boarding pass becomes two flexible venue columns plus a 150px stub. Below that breakpoint the itinerary stacks and dashed vertical perforations become horizontal separators. Paired entourage lists begin at 640px. Wedding-party rows are explicitly configured in data/entourage.ts. Best man/matron, veil/candle, bridesmaids/groomsmen and junior groups form matched pairs; each paired list uses equal-height name tracks from 640px. Cord sponsors, flower girls and offertory occupy centered full-width rows; flower girls/offertory use two name columns from 640px. The three bearer roles share equal columns from 768px. Every group stacks in source order on phones.

The original opening passport remains at most 360px wide inside a fixed, opaque, scrollable full-height stage. After opening, the hero centers one textured passport sheet at a 560px maximum width on the #a0b18c sage field. Hero gutters are 16px mobile and 32px from 640px, with 32px/48px vertical padding. The sheet is an inline-size container with 6% 7% 5% inner padding (8% 7% 7% below 380px). Its top composition centers the names and a 32%-wide square portrait; below the title, the document uses a 35% portrait column and flexible metadata column with a 16px gap, increasing to 20px at 640px. White dashed flight paths appear only from 768px. Keep ordinary positioning, sizing and spacing in JSX utilities, with artwork and typography in the scoped stylesheet.

The RSVP uses 16px horizontal gutters, increasing to 32px at 640px, and 64px vertical padding, increasing to 96px at 768px. Its header details use 12px padding, increasing to 16px at 640px; metadata strips use 8px 12px. The white form panel uses 28px 20px padding, increasing to 32px at 640px, and the deadline stub uses 20px 16px. Form questions use 24px vertical rhythm. The native form grows naturally in page flow without iframe height constraints.

The countdown uses 16px mobile gutters and 32px from 640px, with 48px/64px vertical padding changing at 640px. Its centered ticket caps at 900px. From 864px, the supplied full ticket keeps its native 1297 / 569 aspect ratio with object-contain and no minimum-height stretch; live content occupies the left 76.7% with 9% 3.5% 7% padding. At 863px and below, hide the full ticket artwork and reflow the live content into normal flow at full width with 28px 20px 24px padding. A proportional world-map crop sits behind this content with object-contain and object-position center 32%; a horizontal tear-off stub follows it. The mobile ticket has a white fill, 18px corners and 18px sage top/bottom bands. The stamp backdrop remains 760px auto at 0.65 opacity. The heading plane and artwork are decorative while event copy and timer values remain live text.

The dress-code guide is its own full-screen semantic section after the entourage. A minimum height of 100svh keeps the composition vertically centered while allowing content to grow on short screens. Its full-width reveal caps at 896px, with 24px/48px horizontal gutters and 48px/64px vertical padding changing at 768px. The ticket caps at 240px; its live heading occupies the left 62% at 13% left and 22% top. Explanation text caps at 672px. Swatches are 64px on phones and 80px from 640px, with 32px/40px gaps and 32px/40px top margins. Decorative flight dividers are 224px by 28px and reverse below the swatches. The upper divider has 20px top/bottom margins, increasing to 24px from 640px. Semi-formal has a 24px bottom margin, increasing to 32px from 640px. The lower divider has a 32px top margin, increasing to 40px from 640px. Sage strips at both section edges separate this guide from adjacent content.

## Elevation & Depth

Depth expresses physical keepsakes. The cover has an outer cast shadow and inner spine shadow; the RSVP ticket stays flat on its warm-grey field. Most reading sections stay flat, using tonal changes, fine borders and dashed perforations instead of repeated card shadows.

### Shadow Vocabulary
- **Passport:** `12px 22px 60px #2f422d38, inset 5px 0 9px #263e3840`.
- **Hero passport sheet:** `0 8px 18px #38432f38`.
- **Silver action hover:** `0 5px 16px #21382933`.

## Shapes

Controls have small, nearly square corners. The RSVP uses 3px field/action corners, an 18px upper ticket radius and 14px panel radii. Dashed 1px perforations and 14px circular side cutouts join the header, form and deadline stub. The asymmetric passport corners imply a spine and fore-edge. The hero sheet has 22px corners, framed rectangular portraits and layered supplied travel stamps. Its upper portrait is square; the lower crop has a 0.68 aspect ratio. Boarding-pass panels use fine borders and dashed separators; the decorative barcode is CSS artwork. Circular attire swatches show the two confirmed wedding colours.

## Components

### Buttons

Primary actions use deep sage and paper text. The cover uses the silver gradient. Save the Date is a transparent script heading button on the pale countdown surface, with a 48px minimum height and 16px inline padding. Controls are at least 44px tall, with major buttons and fields at least 48px. Hover changes are restrained: primary background darkens, silver receives a shadow, and the calendar heading changes to Countdown Hover over 180ms (no transition for reduced motion). Focus uses a 2px current-colour outline offset by 5px; text links increase underline thickness on hover.

### Cards / Containers

The RSVP has three connected warm-white ticket panels without a cast shadow; see the RSVP Boarding Pass specification below. The boarding pass groups ceremony, reception and date in one bordered object; venue padding grows from 28px to 36px at 640px. Avoid duplicating the entire invitation as a generic card grid.

### Inputs / Fields

RSVP fields use pale paper fill, a 1px sage border, 3px corners, 12px padding and 16px text. Labels and supporting copy use 14px; body text remains 14–16px. Compact uppercase metadata strips use 12px with 0.09em tracking; the start/edit CTA uses 13px semibold with 0.14em tracking. These ticket labels are distinct from the readable form copy. Attendance choices are at least 48px tall with 12px padding, 12px icon gaps and 8px row gaps. Their 1px border is #bdc7b6; selection uses #e4ecde and a Deep Sage border. Fields retain native required validation and the visible 2px focus outline. The name is required with a 120-character maximum; attendance is required; the optional note allows 1000 characters. Whitespace-only names receive a custom validation message that clears on input.

### RSVP Boarding Pass

`components/RsvpPreview.tsx`, `components/RsvpForm.tsx` and `styles/rsvp.module.css` own the composition, replacing the former two-column reply section. The sage “Boarding pass” header leads into strips naming Bernie & Glenna and Abuyog, Leyte, followed by a full-width “Click here to RSVP” action. This action focuses the first name field; after preview it becomes “Edit your reply.” The white form panel shows “RSVP: Bernie & Glenna,” the guest guidance, an explicit preview notice and the existing native fields. Perforated joins connect the panels, and the bottom stub shows the confirmed RSVP deadline, December 30, 2026: uppercase monospace month/year beside a 2.6rem Instrument Serif day.

The reference image suggests a Google Form, but no form URL was supplied. This implementation uses the existing native form in normal page flow and does not embed Google Forms. “Preview my reply” produces only an in-memory summary, moves focus to that status summary and retains the values for editing. Editing restores the form and focuses the name field. Refreshing discards the draft. No reply is sent or persisted; keep the preview notice, explicit unsubmitted summary message and Contact Glenna mail link visible. Preserve the existing backend boundary until an actual integration is provided.

### Navigation

The paper header has a bottom rule, a serif/script monogram and 44px minimum desktop link targets. RSVP is outlined. The 44px mobile menu button opens a paper dropdown with 48px rows; Escape closes it and restores button focus. Include the keyboard skip link and retain visible focus.

### Passport Hero

`components/PassportHero.tsx` and `styles/passport-hero.module.css` own the hero. A static-imported passport WebP fills the sheet behind live semantic content. The curved Georgia introduction, supplied fingerprint heart, Imperial Script names and framed square photo lead into “Passport to marriage,” a second portrait and Courier New document metadata at medium weight (500). Sydney, travel, Philippines and B&G stamps are decorative images with empty alt text. The passport fields show the confirmed full names, January 10, 2027, 1:00 PM Philippine time, and St. Francis Xavier Parish Church in Buntay, Abuyog, Leyte; Type Wedding and Code PHL are document-theme labels. No invented passport number or ID is shown. The decorative machine line is hidden from assistive technology.

### Countdown Ticket

`sections/CountdownSection.tsx`, `components/Countdown.tsx` and `styles/countdown.module.css` own this section. The user-supplied `assets/countdown/countdown.webp` includes the paper, world map and barcode; `bg-countdown.webp` supplies the repeating travel-stamp backdrop. Mobile `map.webp`, `barcode.webp` and `postmark.webp` are proportional crops from the original user-supplied countdown.png, each with an origin sidecar. All five use static imports; decorative images have empty alt text. The desktop ticket sizes are `(min-width: 964px) 900px, (min-width: 864px) calc(100vw - 64px), 1px`. The mobile map retains `(max-width: 863px) calc(100vw - 32px), 1px`; both stub crops request 44px. Preserve the original artwork proportions rather than stretching the full image to fill a minimum-height mobile frame.

At 863px and below, the tear-off stub is a horizontal flex row with a 32px gap and 12px 20px padding. Its 1px dashed #a6b399 join has 16px circular side notches filled with Countdown Paper. The barcode uses a 44px-wide, auto-height source rotated -90 degrees inside a centered, clipped 160px by 44px frame; the 44px-wide postmark stays upright with auto height. At 864px and above, hide the separate map and stub and retain the original full artwork and right-hand stub.

Australia, a plane and Philippines sit above the four-column timer, followed by “A passport to forever” and the confirmed invitation message. Destination text uses Georgia at `clamp(0.875rem, 3.1cqw, 1.8rem)`; message title uses `clamp(0.8rem, 2cqw, 1.1rem)` and body `clamp(0.75rem, 1.8cqw, 1rem)` with a 65ch maximum. At 863px and below, destinations use `clamp(0.9rem, 4.2cqw, 1.4rem)`, numerals and colons use `clamp(2rem, 9cqw, 3.2rem)`, timer labels use 12px, and title/body copy use 14px with body line-height 1.6. Timer labels remain Days, Hours, Minutes and Seconds. Preserve `role="timer"`, the accessible label, two-digit padding and the initial dash placeholders. The timer continues to derive remaining time from `wedding.datetime` (`2027-01-10T13:00:00+08:00`) and `Date.now()` every second, flooring seconds and clamping at zero. Save the Date retains the existing calendar download and accessible label. The countdown change does not alter the opening, hero fonts, itinerary or RSVP.

### Dress-code Guide

`sections/GuestGuide.tsx` and `styles/dress-code.module.css` own the centered travel composition. The supplied `assets/dress-code/ticket.webp` carries the live semantic “The / Dress code” heading; `world-map.webp` fills the pale green field with object-cover at 0.23 opacity. Both static-imported images are decorative with empty alt text. Ticket sizes are `240px`; map sizes are `(min-width: 1400px) 1400px, 100vw`. Decorative dashed flight paths frame the existing “Semi-formal” attire and unchanged explanation: “Dress for a day of love and celebration. Our wedding colours are sage green and metallic silver.” The lower divider rotates 180 degrees. A solid Hero Sage swatch and a metallic silver gradient each retain a visible text label; do not rely on colour alone. Top and bottom 12px Hero Sage strips mark this full-screen section's boundaries. The guide stays flat without a cast shadow and inherits the existing accessible reveal and reduced-motion behavior.

### Passport Opening

The cover turns from its left spine over 900ms with `cubic-bezier(0.22, 1, 0.36, 1)`, rotating to -100 degrees, fading to zero and scaling to 0.94. The main invitation stays hidden and inert until completion; repeated activation is guarded. Reduced motion hands off immediately. Completion restores page scrolling and moves focus to main content. A fresh visit starts with the cover again.

### Reveals and Disclosures

Scroll reveals start visibly rendered (`initial={false}`), run once at a 0.12 viewport amount, and animate from 16px below and 0.8 opacity to the final state over 700ms with the cover easing. Reduced motion skips them. The FAQ accordion has been removed. Principal sponsors and the wedding party are permanently visible semantic sections without disclosure controls. Both group titles are centered in Imperial Script, using clamp(2.5rem, 6vw, 3rem) at weight 400 and line-height 1.3.

### Photography and Music

The upper square frame uses the questionnaire photo. The lower 0.68 portrait frame uses the separately supplied IMG_8744.jpeg, normalized and resized to an 800px-wide WebP with `object-position: 50% 20%`. Both photos have descriptive alt text. The supplied transparent heart.png replaces the generic heart icon; its 160px-wide lossless WebP sits above the names. Each added asset has an origin sidecar. Preserve responsive Next Image configuration: the backdrop targets the 560px sheet, and photos/stamps use their individual frame sizes. The five user-supplied PNG artworks were locally converted to client-local WebP assets in `assets/passport/`, preserving stamp alpha; the passport was cropped to remove its outer white margin. Each shipping WebP retains its matching `.webp.json` provenance sidecar. These supplied assets replace the previous hero's CSS destination stamp and arch, without changing the original opening cover. The countdown uses its own separately supplied artwork documented above. The footer song link has been removed as requested; the supplied song reference remains in client data.

### Postcard Footer

The farewell is a sage-and-cream postcard composition derived from the supplied reference: a three-photo strip on the left, handwritten closing on the right and airplane postage. `sections/PostcardFooter.tsx` and `styles/postcard-footer.module.css` own it. The existing couple memories photos and celebration photo are reused as static imports; the existing dress-code world map sits behind them at 0.12 opacity. No new photography or global styling is introduced.

**The Farewell Keepsake Rule.** Keep the three-photo strip, handwritten closing and airplane postage together as the footer's travel keepsake.

The mobile-first composition retains two columns, with a 28% photo track and flexible postcard track, inside a 760px maximum width. The strip overlaps the postcard and rotates -7 degrees; the postcard rotates 2 degrees and starts 48px lower, increasing to 80px at 640px. Footer gutters increase from 24px to 48px at 640px; top padding increases from 64px to 96px, while bottom padding stays 32px. Photo frames use a 0.9 aspect ratio, center 28% focal placement and responsive Next Image sizes of 200px from 900px, otherwise 25vw. The decorative map uses 100vw.

Warm cream paper has a fine border and an inset Sage outline offset by -6px. The strip casts a soft `0 8px 22px #30483d26` shadow; the postcard uses `0 10px 28px #30483d1a`. Airplane postage has a 2px dashed border and 8-degree rotation. Georgia italic letters spell LOVE in four small outlined squares. These paper and postage details remain scoped to this composition.

“From our hearts,” “See you at / our forever” and the couple's names use the existing script variable. The date uses Georgia at `clamp(0.65rem, 1.8vw, 0.875rem)`; the message and names use the frontmatter postcard scales. The confirmed date and hashtag continue to come from wedding data, and “Made with love by Modern Invites” remains below. Photo and text Reveal wrappers inherit the invitation's default-visible, reduced-motion behavior; decorative map, pin, plane and LOVE tiles stay hidden from assistive technology while photographs retain alt text.

## Do's and Don'ts

### Do:
- **Do** preserve the client's sage and metallic silver passport theme.
- **Do** use script for names and serif for expressive headings, with readable body copy.
- **Do** retain at least 44px interaction targets, visible focus and reduced-motion alternatives.
- **Do** preserve the hidden, inert main-content handoff until opening completes.
- **Do** keep the RSVP preview explicitly network-free and unsubmitted.
- **Do** preserve the supplied photograph's provenance and responsive sizing.

### Don't:
- **Don't** invent relationship history, stock travel photographs or unconfirmed event details.
- **Don't** treat the music search link as background audio.
- **Don't** hide essential information behind an animation's initial state.
- **Don't** move this client's styling into shared global theme files.

### Centered script section titles

All prominent section and ticket titles now use Imperial Script at weight 400 and are centered: passport title, countdown message, itinerary, ceremony/reception labels, entourage headings, Dress code, boarding-pass RSVP header and form title. The dress-code ticket pairs its script title with an uppercase Georgia “The” lead-in. Venue names, role labels, event details, inputs and body copy keep their readable typefaces.

### Passport title font exceptions
Per client revision, Passport to marriage retains its original uppercase Georgia treatment (600 weight, 0.2em tracking, 0.875–1.2rem). A passport to forever retains its uppercase body-family treatment (700 weight, 0.8–1.1rem; 14px on mobile). Both remain centered; other section titles keep their confirmed script style.

### Couple memories collage
Before the entourage, CoupleMemories presents the two client-supplied selfies as full portrait photo prints on a warm #f7f4e9 field. A 640px two-column composition uses -12deg/+9deg rotations, -18px/+24px vertical offsets, off-white borders, deep-sage caption bands and cream Georgia italic captions. Reuse the supplied B&G stamp, with extra clearance below captions on phones. Photos are orientation-normalized, 900px WebPs at quality 85, static imported with responsive sizes and lazy loading. Captions identify the couple and express Together, always; no unconfirmed dates or milestones are added.

The couple memories section fills at least 100svh and centers its full-width, 640px-capped collage vertically and horizontally. Retain natural height growth on short screens to avoid clipping the rotated prints.

Collage decoration now reuses the supplied Sydney, travel-plane and Philippines stamps around the outer photo corners, alongside B&G. Decorative stamps keep empty alt text and pointer-events disabled; 0.8 opacity and individual rotations retain the passport aesthetic without obscuring faces or captions.

The photo collage now shares the existing countdown stamp-pattern asset, repeated at 760px width with 0.35 opacity over warm paper. Keep the pattern behind the photos and individual stamps in an isolated decorative layer.

### Invitation-wide motion
The existing opening transition hands off to InvitationMotion only once opened. Reveal uses the existing Framer Motion runtime, default-visible content and once-only 0.12 visibility triggers. Section entrances travel 16px with 0.8-to-1 opacity over 700ms; photos add a restrained 0.98-to-1 scale. Text travels 8px, with name delays capped at 240ms. Collage stamps settle from 1.08 scale over 500ms, staggered by150–300ms. Entourage list semantics and aligned grid rows remain intact. Hero, itinerary, countdown, collage, entourage, dress code, RSVP and footer participate. Reduced motion skips all entrance movement and delays. No loops or new dependencies.

Text and artwork now animate individually within sections: hero names and passport title, photos and stamps, countdown title/message and ticket, entourage titles, dress-code ticket/dividers/attire/copy/swatches, and RSVP title/intro. Semantic heading IDs are preserved through Reveal; text delays remain bounded below 350ms. Typography and event content stay unchanged; existing reduced-motion and default-visible behavior apply.

### Guest reminders
GuestReminders follows the wedding hashtag and sits immediately before RSVP. A centered script heading introduces the confirmed RSVP deadline (December 30, 2026), arrival 30 minutes before ceremony, and direction to proceed to reception after ceremony. Semantic definition pairs use readable body type, 32px separation and bounded text reveals, within a 576px measure.

### Wedding hashtag
A dedicated WeddingHashtag section sits between the dress-code section and guest reminders. Centered script heading, readable medium body hashtag, pale sage background and gentle text reveals. Preserve the exact hashtag from wedding data and allow a natural optional wrap before Extraor on narrow phones. The duplicate hashtag was removed from the footer.

### Background music
The user-supplied Westlife MP3 is stored under client assets/music and imported through the repository's existing MP3 asset rule. Starts synchronously from the Open invitation gesture at volume0.4 and loops. No preload before opening. Accessible fixed lower-right play/pause control appears after opening, with loading/error status and retry. Opening animation and form behavior remain independent of playback success.

### Hinged passport opening
The cover rotates from its left spine to -155deg over1.25s using easing[0.45,0,0.15,1], with a paper backside and stationary innerpage. The book shifts24% and scales0.9 to balance the spread. The real invitation becomes visible beneath the still-opaque opening stage, then the stage fades out over500ms. Scroll stays locked and focus transfers only after dismissal. Reduced motion skips the turn and fade. Music still starts in the original click gesture; repeat clicks are guarded and animation controls stop on unmount.



The guest reminders now reuse the itinerary boarding-pass design: sage paper, thin border, dashed separators, script panel titles and a matching airplane/date/barcode stub. Three note panels share a desktop row and stack vertically on mobile. Exact reminder text and position before RSVP are preserved.
