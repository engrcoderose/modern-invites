---
name: "Jhondy & Zanthya Jarnielle"
description: "A personal garden invitation in white floral lace, warm paper and vintage mauve."
colors:
  paper: "#fff9f3"
  blush: "#f6e8e5"
  ink: "#553b41"
  mauve: "#704855"
  mauve-hover: "#573640"
  rose: "#b98580"
  line: "#d7bcb0"
  garden-ground: "#36392d"
  on-garden: "#fffdf9"
  champagne-reference: "#e8c7a6"
  ivory-reference: "#f8eee3"
  blush-pink-reference: "#efb1b1"
  dusty-rose-reference: "#c88a86"
  vintage-mauve-reference: "#9b6c79"
  rose-gold-reference: "#bd825a"
typography:
  display:
    fontFamily: "Imperial Script, Brush Script MT, cursive"
    fontSize: "clamp(1.4rem, 6.4cqw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.15
  headline:
    fontFamily: "Imperial Script, Brush Script MT, cursive"
    fontSize: "clamp(2.8rem, 4.5vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.18
  signature:
    fontFamily: "Imperial Script, Brush Script MT, cursive"
    fontSize: "clamp(2.2rem, 4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 2
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: ".875rem"
    fontWeight: 400
    lineHeight: 1.428571
rounded:
  square: "0"
  round: "50%"
spacing:
  control-x: "32px"
  control-y: "12px"
  gutter: "24px"
  gutter-wide: "48px"
  section: "80px"
  section-wide: "112px"
components:
  button-primary:
    backgroundColor: "{colors.mauve}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "12px 32px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.mauve-hover}"
  button-submit:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "8px 24px"
    height: "48px"
    width: "100%"
  input:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "4px 12px"
    height: "48px"
    width: "100%"
  attendance:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "12px 16px"
    height: "48px"
  attendance-selected:
    backgroundColor: "{colors.blush}"
  navigation:
    textColor: "{colors.on-garden}"
    typography: "{typography.label}"
    padding: "12px 0"
  date-ticket:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "32px"
    width: "260px"
  text-link:
    textColor: "{colors.ink}"
    height: "44px"
  swatch:
    rounded: "{rounded.round}"
    size: "44px"
---

# Design System: Jhondy & Zanthya Jarnielle

## Overview

**Creative North Star: "The Garden Letter"**

A personal invitation assembled from real rose-garden photographs, the client's white floral lace and warm textured paper. Imperial Script feels handwritten against bookish serif text; vintage mauve gives the stationery a quiet romantic weight. Materials carry the atmosphere, while names, dates and actions remain real accessible text.

The user's complete garden-and-paper reference replaces the rejected generic layout. Its character comes from different kinds of keepsakes: a lace letter, loose botanical prints, a tilted paper reply envelope and a framed date. Vary alignment and scale deliberately while keeping practical information calm. Credited stock gardens are decorative atmosphere, never evidence of the couple's venues. Only the subtle blank paper texture is generated.

**Key Characteristics:**

- Real rose-garden photographs and the client's exact white floral lace.
- Warm ivory and textured mauve paper with restrained rules and paper shadows.
- Imperial Script expression, Libre Baskerville reading text and Inter controls.
- Varied stationery compositions, square actions and generous reading space.

## Colors

The six warm wedding colors remain intact as labeled attire references; deeper rose-brown functional tones provide readable text and controls.

### Primary

- **Deep Vintage Mauve** (`mauve`): paper bands, opening action, selected radio borders and focus accents. Its darker hover partner belongs to the opening action.
- **Rose-Brown Ink** (`ink`): reading text on ivory, lace-card names, dates, venue information and the RSVP submit action.

### Secondary

- **Dusty Rose Accent** (`rose`): RSVP theme borders and scoped scrollbar thumb.

### Tertiary

- **Champagne, Ivory, Blush pink, Dusty rose, Vintage mauve and Rose gold**: the six `*-reference` tokens reproduce the supplied palette in visible labeled attire swatches. They are client color references, not interchangeable text colors.

### Neutral

- **Ivory Paper** (`paper`): main reading canvas and reversed text on mauve paper.
- **Blush Paper** (`blush`): selected attendance fill.
- **Champagne Rule** (`line`): date ticket, venue and FAQ dividers, and form outlines.
- **Garden Ground** (`garden-ground`): opaque fallback behind photography and the opening layer.
- **Garden White** (`on-garden`): navigation, opening caption and footer text over photography.

**The Reference Palette Rule.** Preserve the six labeled wedding swatches; use the deeper functional tones for text and controls that need contrast.

## Typography

**Display Font:** Imperial Script through the existing root `--font-imperial` variable, with Brush Script MT and cursive fallbacks.

**Body Font:** Libre Baskerville through `--font-libre-baskerville`, with Georgia and serif fallbacks.

**Control Font:** Inter through `--font-inter`, with Arial and sans-serif fallbacks.

The pairing evokes a handwritten letter with printed details. Script supplies short expression; serif text carries the welcome, families, dates and venues. Navigation, buttons, labels and fields use Inter. Do not introduce another font to imitate the reference.

### Hierarchy

- **Display:** fluid container-relative names on lace. The conjunction is smaller; the bride's name moves to a new line below the small breakpoint.
- **Headline:** fluid script section headings with balanced wrapping. Small script subheads use existing large type steps (2.25rem or 3rem).
- **Signature:** smaller fluid script for the welcome sign-off and footer names.
- **Title:** serif family and venue names. RSVP subheadings use a dedicated size (1.5rem); the date-ticket numeral is deliberately larger (4.5rem).
- **Body:** regular serif reading text with spacious line height and narrow measures. Supporting details use the smaller body step (.875rem).
- **Label:** compact Inter navigation and actions. RSVP labels use a slightly larger size (.9rem); inputs and submit use the standard reading size (1rem).

**The Printed Type Rule.** Keep long reading text in Libre Baskerville and controls in Inter; reserve Imperial Script for short expressive headings, names and initials.

## Layout

Photographic atmosphere surrounds tactile paper; varied keepsake compositions replace a repeated card grid. The page's sequence belongs to `.impeccable/surfaces/app-jhondy-and-zanthya-page-tsx.md`, not a universal template for future surfaces.

The lace card is fluid up to 720px in a landscape frame (1000:780). Text sits in its generous central inset (18% vertically, 19% horizontally). The opening is a fixed, scrollable dialog with a viewport-height centered composition. The main hero has a minimum height (560px, increasing to 720px at 640px). Navigation is an absolute overlay above that hero, not a sticky bar.

Standard paper sections use the section spacing tokens, increasing at 640px. Compositions cap at 64rem; families at 56rem; each welcome column at 28rem; RSVP at 32rem; FAQ at 42rem. Welcome columns split evenly at 768px. Venues split at that breakpoint into smaller date-ticket and larger location columns (.85fr / 1.15fr). Families split at 640px. Swatches move from three to six columns at 640px. RSVP remains narrow and centered.

Two botanical prints overlap at different angles (-7deg and 7deg); the reply envelope tilts (-8deg) over a monochrome garden. Keep other information upright. Paper rails near the outer edges move closer to the edge on narrow screens.

Gardens fill their frames with object-cover; the main crop centers slightly low (50% 58%), and the monochrome interlude lower still (50% 65%). Photos use static imports, responsive source sizes and the normal Next optimizer. The original lace is losslessly compressed with identical decoded pixels, filtered to white and rotated/cropped in the browser. It selectively bypasses lossy optimization because the alpha filter would otherwise lose fine white detail. Prioritize only the immediately visible opening imagery.

## Elevation & Depth

Depth comes from subtle textured paper, edge rails, print margins and soft shadows under physical keepsakes. Ivory and mauve paper layer a translucent flat-color wash over the texture (520px repeat), preserving the pale paper and true client mauve rather than multiplying them into yellow or wine. Reading sections and form containers remain flat with fine rules. Garden overlays darken photography behind light text; the footer is more strongly shaded.

### Shadow Vocabulary

- **Botanical print** (`0 7px 18px #553b4120`): loose paper photographs.
- **Reply envelope** (`filter: drop-shadow(0 12px 19px #20131d40)`): follows the clipped envelope silhouette.
- **Reply insert** (`0 2px 4px #553b411c`): shallow paper separation inside the envelope.
- **Swatch edge** (`inset 0 0 0 1px #553b4130`): faint boundary around fabric-color circles.

**The Physical Depth Rule.** Reserve visible material shadows for paper keepsakes; keep reading sections and form containers flat.

Opening lifts and dissolves the foreground over an opaque garden backing (800ms). Completion exposes the main content, which enters with a short fade (550ms). One-time scroll reveals move upward slightly (16px); exact timings are in the sidecar. Reduced motion opens directly and removes reveal, entrance and reply-card movement. Content starts visible and stays available when observation is unavailable.

## Shapes

Square controls and fields, fine rules and a double-line rectangular date ticket provide printed structure. Circular shapes belong to attire swatches. The client's lace supplies the organic floral edge; preserve its motifs rather than drawing substitutes. Initials overlap freely without an enclosing seal or oval.

The reply envelope is native CSS paper geometry: clipped back and front folds around a rectangular insert, with subtle diagonal fold lines. It is a functional RSVP link, not an illustration replacing useful text.

## Components

### Buttons

The opening action is a solid mauve rectangle with ivory text, matching border and generous horizontal padding. Hover deepens the fill over 200ms. Minimum touch height is 48px. Opening disables repeated activation, changes the label to “Opening…” and dims the action slightly. The RSVP submit action is full width, square and ink-colored with white text; hover reduces opacity and pending submission disables it.

Map and calendar actions are underlined inline text links with small line icons and minimum touch height (44px). Current-color keyboard focus has a clear outline (2px) and offset (5px); shared fields retain their additional focus ring.

### Cards / Containers

Lace stationery frames the opening and hero. The welcome is an open letter beside botanical prints. Family text sits on mauve paper with a fine divider. Venues are left-aligned open compositions with bottom rules beside a date ticket. FAQ rows and RSVP stay on unraised ivory paper.

### Inputs / Fields

The shared minimal RSVP form supplies transparent square fields with champagne borders and ink text. Minimum height grows at 640px (48px to 56px). Equal “Yes” and “No” radio cells gain a mauve border and blush fill when selected. The optional contact-number field follows a top divider. Name and attendance are required; email, dietary needs and message fields are hidden in this draft.

Feedback appears inline, pending fields dim, and completion receives focus. Persistent preview messages explain that replies are not sent or saved. The client injects a local preview submitter; a real admin record and integration remain pending.

### Navigation

Four small Inter anchor links flank a centered script mark over a dark-to-transparent gradient on the garden. The mark is hidden below 640px. Links keep generous touch targets; hover underlines them. There is no filled mauve bar, sticky behavior or current-section indicator. A focus-revealed skip link reaches the invitation.

### Client Lace Stationery

The exact supplied lace is displayed through a scoped SVG color/alpha filter retaining white pixels and excluding the source water background. CSS rotates and crops it into the horizontal card. Names and date remain real HTML. Decorative images have empty alternatives and do not intercept interaction. Shipping rasters retain provenance; garden credits live in `assets/photos/CREDITS.txt`.

The opening is modal. Main content stays hidden and inert until opening finishes, then receives focus. Refresh restarts the cover. Opening is a guarded foreground fade, not a scroll action.

### Reply Envelope, Swatches and FAQ

The entire tilted envelope links to RSVP with an explicit accessible label. Its insert lifts on hover (-5px over 300ms); reduced motion removes movement. The insert contains only “Kindly respond”, aligned to the top with generous padding (32px, increasing to 36px at 640px) so it stays clear of the front fold. The front retains the initials and “Open RSVP”; the deadline remains in the RSVP area and FAQ. Six labeled circular swatches form a ribbon on mauve, growing at 640px (44px to 48px). Native FAQ disclosures have bottom rules and spacious summaries; expanded summaries change to mauve.

## Do's and Don'ts

### Do:

- **Do** preserve the six labeled client palette swatches.
- **Do** use the supplied lace motifs and keep invitation text as real HTML.
- **Do** use credited real garden photography as decorative atmosphere.
- **Do** pair Imperial Script expression with Libre Baskerville reading text and Inter controls.
- **Do** keep ordinary content flat and reserve shadows for physical paper keepsakes.
- **Do** retain guarded opening, visible keyboard focus and direct reduced-motion behavior.
- **Do** keep RSVP preview and non-persistence messages explicit.

### Don't:

- **Don't** return to the rejected generic swan-and-envelope-card layout.
- **Don't** regenerate the client's lace or apply lossy processing that erases its white detail.
- **Don't** invent couple portraits, venue photographs, event facts or policies.
- **Don't** replace varied stationery compositions with repeated rounded elevated cards.
- **Don't** set long instructions or form labels in decorative script.
- **Don't** bake names, dates or actions into raster artwork.
- **Don't** make event information depend on a reveal animation completing.
