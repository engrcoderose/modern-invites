---
name: Ben and AJ
description: A reference-matched botanical wedding invitation in chocolate, olive, and beige.
colors:
  chocolate: "#35251f"
  cream: "rgb(232 221 203)"
  paper: "rgb(246 240 229)"
  ink: "rgb(56 42 35)"
  muted: "rgb(105 91 76)"
  accent: "rgb(91 97 62)"
  accent-dark: "rgb(66 74 44)"
  line: "rgb(155 139 113)"
  olive: "rgb(91 97 62)"
  olive-deep: "rgb(53 61 44)"
  olive-shadow: "rgb(35 39 29)"
  sage: "rgb(196 197 169)"
  ivory: "rgb(255 246 234)"
  clay: "rgb(176 151 122)"
  sand: "rgb(224 210 187)"
  error: "rgb(146 47 37)"
typography:
  display:
    fontFamily: '"BA Imperial", script'
    fontSize: "clamp(5rem, 10vw, 8rem)"
    fontWeight: 400
    lineHeight: 1.05
  headline:
    fontFamily: '"BA Instrument", serif'
    fontSize: "clamp(2.1rem, 3.4vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.025em"
  accent:
    fontFamily: '"BA Mea Culpa", serif'
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: '"BA Inter", Arial, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "2rem"
  label:
    fontFamily: '"BA Inter", system-ui, sans-serif'
    fontSize: "0.75rem"
    lineHeight: "1rem"
    letterSpacing: "0.3em"
  label-compact:
    fontFamily: '"BA Inter", Arial, sans-serif'
    fontSize: "10px"
    letterSpacing: "0.28em"
  rsvp-word:
    fontFamily: '"BA Noto", Georgia, serif'
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  field-y: "12px"
  mobile-gutter: "20px"
  wide-gutter: "32px"
  section-gap: "40px"
  section-compact: "64px"
  section-mobile: "80px"
  section-wide: "112px"
components:
  button-map:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-map-hover:
    backgroundColor: "{colors.accent-dark}"
  button-preview:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ivory}"
    padding: "16px 24px"
    width: "100%"
  button-preview-hover:
    backgroundColor: "{colors.accent-dark}"
  field:
    textColor: "{colors.ink}"
    padding: "12px 0"
    width: "100%"
  navigation-scrolled:
    backgroundColor: "{colors.olive-deep}"
  venue-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "32px 24px"
  timeline-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "48px 20px"
---

# Design System: Ben and AJ

## Overview

**Creative North Star: "The Botanical Wedding Keepsake"**

This client invitation preserves the accepted Anjo and Jasmin reconstruction for its framed media, photographic pauses, layered gallery, editorial story, illustrated timeline, and typography roles. The opening has its own newer authority: the user's supplied realistic olive cotton-paper envelope with a rounded triangular flap, gold For You wax seal, and white/green florals, followed by their explicit beige-background request. That opening replaces the former scalloped embossed envelope; the remaining invitation composition stays intact.

Warm paper surfaces alternate with olive photography and chocolate entourage material. Inter makes the long invitation readable; Imperial Script, Instrument Serif, and Mea Culpa supply distinct expressive roles. The system is scoped to `app/ben-and-aj/`; root marketing tokens do not prescribe this invitation. This record captures the rebuilt code-led implementation, with no separate image comp.

**Key Characteristics:**

- Olive cotton-paper envelope, rounded triangular flap, antique gold For You seal, and white/green florals on beige.
- Photographic full sections, framed compositions, and an interactive layered gallery.
- Editorial serif hierarchy, connected script names, and Inter reading text.
- Illustrated vertical timeline, paired entourage names, and quiet botanical detail.
- Deliberate opening handoff, decoded photo crossfades, and reduced-motion alternatives.

## Colors

The frontmatter preserves the source's RGB color model. Scoped CSS stores triplets in `--ba-*` variables; consume them with `rgb(var(--ba-…))` and slash alpha where required. The opening ground uses the cream color as the direct CSS value `#e8ddcb`; chocolate remains a direct CSS color in the entourage material.

### Primary

- **Olive Accent / Olive:** the source retains both names for the same color. Accent drives actions and interaction details; olive belongs to the invitation palette.
- **Dark Olive Accent:** action hover, expressive accents, and smaller headings.
- **Deep Olive / Olive Shadow:** navigation after scrolling, photographic foundations, overlays, modal surroundings, and the darkest reading pauses.
- **Chocolate:** the warm entourage ground, with brown paper gradients and botanical texture.

### Secondary

- **Sage:** supporting details and the framed slideshow mat.
- **Clay:** small footer rules and warm detail.

### Neutral

- **Cream:** the explicitly requested beige opening background, plus memory mosaic, gifts, and footer.
- **Warm Paper:** venue/timeline cards and RSVP surface.
- **Sand:** countdown, story, timeline surroundings, sharing, and FAQ grounds.
- **Ivory:** lettering and controls over dark photography.
- **Warm Ink:** primary text on light material.
- **Muted Brown:** paragraphs, secondary content, and full-opacity input placeholders.
- **Warm Line:** fine borders, dividers, framing, and form underlines.

The error token is reserved for announced form validation. The guest-guide swatches in `data/wedding.ts` describe the wedding theme; they do not establish additional attire requirements.

**The Material Continuity Rule.** Preserve the accepted invitation's paper, photographic, olive, and chocolate section relationships, with the user's newer beige-and-olive opening. Do not replace them with a uniform background or a marketing palette.

## Typography

**Names:** Imperial Script, self-hosted as **BA Imperial**. Keep complete connected names intact.

**Editorial:** Instrument Serif, self-hosted as **BA Instrument**. Use it for the story headline, times, venue names, entourage names, and mixed section headings.

**Accents:** Mea Culpa, self-hosted as **BA Mea Culpa**. It supplies expressive words within editorial headings, the countdown heading, RSVP phrase, and footer names.

**Reading:** Inter, self-hosted as **BA Inter**, with Arial/system sans-serif fallbacks. It carries prose, controls, labels, and navigation.

**RSVP word only:** Noto Serif, self-hosted as **BA Noto**, with Georgia/serif fallbacks. The explicit RSVP word overrides the surrounding Mea Culpa phrase.

The client-local font faces and variables prevent other invitations' loaded family definitions from changing these roles. Reuse the local licensed assets and notices.

### Hierarchy

- **Display:** hero names use the display token, stacked on mobile and inline from the medium breakpoint. The ampersand is half size.
- **Headline:** the frontmatter headline token records the uppercase editorial story title. Other editorial headings use their established responsive sizes, commonly (2.25–3.75rem), with larger sharing/gift statements.
- **Accent:** the accent token records the mobile RSVP phrase; the larger breakpoint raises that phrase to (3.75rem). Do not substitute this font for Imperial's hero names.
- **Body:** the body token records reading paragraphs with open leading. Smaller supporting text uses the existing (0.875rem) size and (1.75rem) leading.
- **Label:** the label token records tracked uppercase section eyebrows. Short hero/section labels vary their established tracking (.12–.4em); ordinary navigation and form labels stay readable and untracked.
- **Compact label:** the opening Tap to open action uses the compact label token, rising to the existing small label size (12px) at the small breakpoint. It remains on the envelope rather than becoming a detached action.
- **RSVP word:** the special family token applies only to the RSVP word, inheriting its surrounding size.

**The Five Roles Rule.** Inter reads, Imperial names, Instrument structures, Mea Culpa accents, and Noto marks the RSVP word. Preserve those distinctions when adding content.

## Layout

Follow the reference spine recorded in the surface contract: envelope → framed opening media → monogram hero → countdown → layered gallery → editorial story and full photo → illustrated timeline → photo → entourage → venues → attire → framed photo memories → sharing → gifts → photo and supporting details → photo → FAQ → memory mosaic → RSVP → floral footer. This composition belongs to this invitation; it is not a repository-wide template.

The opening button is the envelope itself, keeping the supplied landscape proportion (1.52:1) across mobile and desktop. Its width is the minimum of the available container, (880px), and (92svh), inside opening gutters (20px). White/green photographic floral cutouts occupy the lower-left and upper-right corners behind it. The on-envelope Tap to open label is the only initial action; Ben and AJ’s names/date appear on the cream card as it rises during opening. Keep them inside that opening object rather than adding competing copy outside it.

Content usually centers within (64–72rem), with navigation up to (80rem). Mobile gutters vary by section (12–24px), then grow at larger breakpoints. Common section spacing is recorded in the frontmatter. The story becomes an editorial split at the large breakpoint; its two differently proportioned photographs sit beside one another from the small breakpoint. Venue cards become two columns at the medium breakpoint. Parents and sponsor pairs retain two columns even on mobile; other entourage groups follow the source's centered and paired arrangements.

The navigation is fixed, initially transparent, then deep olive after scrolling or when its menu opens. Full link navigation appears at the extra-large breakpoint (1280px); smaller layouts use the menu button and vertical panel. Anchor offsets (5rem) clear the bar. Hero names stack below the medium breakpoint. The two-column mobile memory mosaic becomes four columns at the medium breakpoint, with taller leading tiles.

Framed photo memories center the foreground on a matching blurred backdrop. The frame is (84vw) on mobile, (65vw) from the small breakpoint, and (42vw) from the large breakpoint, capped at (800px). Its aspect changes from (3:2) to (16:9). Preserve the mobile contain/desktop cover distinction and accurate responsive image sizes, including height-driven cover crops in the hero and full-viewport photo breaks.

Use Tailwind for simple layout and responsive rules. Scope material treatments, type definitions, clipping, framing, and animation to this client's CSS.

## Elevation & Depth

Depth combines the supplied envelope's realistic material with the accepted invitation's photographic layers. The olive envelope uses a continuous fiber texture, shaded folded planes, front/back flap faces, and a changing contact shadow. The antique-gold For You raster seal releases independently before the flap opens. Use the transparent generated seal and floral PNGs rather than reconstructing them with CSS. The optimized paper texture is a local WebP (600px, approximately 36KB). Exact built-in generation prompts sit alongside `olive-fiber-paper-v1.webp`, `gold-for-you-seal-v1.png`, and `ivory-opening-florals-v1.png` as matching `.prompt.txt` files; provenance remains with the assets.

Gallery cards recede through perspective, offset, rotation, opacity, and scale. Timeline and venue cards lift gently from paper or photography; they are part of the reference composition. Foreground photo memories float above the blurred matching image. Botanical material remains behind text and controls.

### Shadow Vocabulary

- **Gallery card:** `0 18px 40px -16px #51463e55`.
- **Timeline paper:** `0 24px 70px -40px #57361c55`.
- **Venue card:** `0 20px 60px -30px #211b1480`.
- **Opening media:** `0 24px 80px #00000045`.
- **Framed memories:** `0 24px 65px #00000050`.
- **Envelope:** layered soft shadows (`0 2px 3px #27251440`, `5px 15px 22px #514b3429`, `15px 38px 65px #514b342e`).
- **Gold raster seal:** layered drop shadows (`2px 4px 2px #1d241b8c`, `4px 9px 7px #1d241b38`).
- **Opening florals:** a soft photographic cutout shadow (`8px 18px 16px #4b483024`).
- **Cream card:** a light offset shadow (`1px 5px 9px #1b231834`), with a fine border and inset rule.

## Shapes

The local radius variable is (.5rem), producing the established small, medium, and large corners through the existing Tailwind configuration. Gallery cards grow from the large radius to the two-extra-large radius at the small breakpoint; timeline paper uses the two-extra-large radius; venue cards use the large radius; map actions use medium corners. RSVP fields and submission buttons remain straight-edged. Do not reintroduce the previous arched portrait system.

The envelope has its own slight outer corner (5px), a rounded triangular SVG flap, fine fold seams, and an irregular antique-gold raster seal. A cream card sits behind the front pocket. The former scalloped edge, embossed scroll decoration, and chocolate monogram seal are superseded. Monograms and gallery/viewer controls use circles. Opening media adds clipped corner-line framing around the photographic rectangle.

## Components

### Buttons

Olive actions use ivory text and a dark-olive hover. Map actions use the mapped radius/padding token and minimum touch height (48px); RSVP preview actions are full-width and square with deeper padding. Gallery arrows use circular olive controls and a fine paper border; viewer controls use dark translucent circles. Footer return navigation is a paper pill with a fine border.

Focus uses an offset current-color outline (2px with 4px offset), with specific contrasting focus treatments where the source supplies them. Keep loading indicators and disabled opacity in the RSVP preview.

### Inputs / Fields

RSVP input and attendance selects use a single warm-line bottom border, transparent ground, zero horizontal padding, and body-sized Inter text. Muted placeholder text is fully opaque. Labels remain visible; errors use the error color and announced feedback. Preserve focus movement between name search, household response, and sample completion.

### Navigation and Monogram

A fine circular outline surrounds the Instrument B/AJ and Imperial ampersand. The same client monogram appears in navigation and the hero. Desktop links reveal an underline from the left; mobile navigation opens a deep-olive vertical panel, closes on selection or Escape, and exposes expanded state. Section movement respects reduced motion.

### Cards / Containers

Venue cards are warm paper on a shaded photographic section, with script category, decorative illustration, editorial venue name, useful time, and map action. Current illustrations are decorative placeholders; precise addresses and final venue art remain pending. Timeline paper has an inset border and illustrated stations, with a dotted vertical track. Desktop entries alternate sides; mobile keeps illustrations, dots, and text in ordered columns. Parent/sponsor name pairings retain supplied order.

### Envelope and Opening Media

The opening follows the user-supplied envelope photograph and beige-background instruction. Clicking locks repeat activation and hides the on-envelope label. The gold For You seal releases over (380ms), lifting, rotating, enlarging slightly, and fading independently. After a short delay (160ms), the rounded flap hinges backward through (180 degrees) over (1.2s), showing front/back faces and a fading contact shadow. Its layer moves behind the card only after the guarded rotation update reaches (90 degrees), avoiding an early stacking jump.

The cream card draws upward from (6%) to (-48%) after a delay (1.32s), over (1.2s). Completion triggers the cover fade (450ms). The whole envelope also settles down (12% of its height) and scales to (.82) during opening, leaving room for the fully opened flap. Reduced motion skips the spatial sequence and starts a short fade (150ms) immediately. Tab is contained in the opening dialog; activation returns focus there during the sequence. Underlying content remains hidden and inert until handoff, then focus moves to main content.

The first revealed section is a framed still over a darkened photographic background. Its visible caption says the pre-wedding film will follow. Do not present the still as a playable film or add an invented play control.

### Galleries and Photo Crossfades

The layered gallery centers the active portrait with up to three nearby layers on either side. Previous/next, dots, arrow keys, Home/End, and horizontal swipe change the active photo. Selecting a side card centers it; selecting the active card opens the modal. The gallery transition uses (650ms) with the established decelerating curve. Modal controls support keyboard navigation and Escape; closing restores focus.

Hero and framed photo memories share the slideshow implementation. Decode each new photo before revealing it, paint a hidden start across two animation frames, and use a CSS opacity transition (1s). Keep the outgoing layer fully opaque until the incoming transition finishes. Retain visited mounted layers, serialize transitions, and ignore stale or unrelated completion events. Loading failure retains the current image and exposes retry feedback. Autoplay waits (4s), pauses outside view or in hidden tabs, and stays off for reduced motion. Manual selection pauses playback; controls allow resuming.

### Text, Photo, and Footer Motion

Scroll reveals enhance already-visible content once, with blur removal and configurable offset/scale over (850ms); delays cap at (240ms). Story paragraphs use their own short stagger. Hero lettering unveils each connected name as a whole, with a separate ampersand reveal and delayed supporting copy. Preserve connected script strokes rather than splitting names into letters.

Small photographic drift is desktop-only and disabled for reduced motion. Timeline progress decorates the readable ordered list. Footer flowers sway over (8s), pausing outside the viewport or in hidden tabs. The scoped reduced-motion rule disables CSS animation/transitions and smooth scrolling; Motion components also honor the user preference.

### FAQ and RSVP

FAQ prompts use Instrument, small numbered Inter labels, and fine ruled rows on a translucent paper panel. The existing accessible single-open accordion supplies the behavior.

The default RSVP is an explicitly labeled browser-only sample using fictional Alex Reyes/Jamie Reyes guests. It supports name validation, per-guest attendance, loading, and sample completion; nothing is sent or saved. Only a confirmed future event slug activates the shared SmartRsvpFlow. Keep that distinction visible.

## Do's and Don'ts

### Do:

- **Do** preserve the accepted reference composition and typography roles after the user-authorized opening replacement.
- **Do** keep the beige opening, olive fiber paper, rounded triangular flap, gold For You seal, and white/green florals.
- **Do** retain paired mobile parents/sponsors, the editorial story, and illustrated timeline.
- **Do** preserve decoded CSS crossfades, complete outgoing coverage, and reduced-motion behavior.
- **Do** label authorized placeholder photography, pending film/media, and sample RSVP honestly.
- **Do** keep source media and artwork in the client folder and applicable data modules with asset provenance.

### Don't:

- **Don't** treat matching fonts and floral assets alone as a match to the reference.
- **Don't** restore the superseded scalloped embossed opening, chocolate monogram seal, detached opening button, or arched portrait layout.
- **Don't** impose root marketing colors, type, or component shapes on the invitation.
- **Don't** split connected script names into separately animated letters.
- **Don't** fade the outgoing photo before the incoming opacity transition completes.
- **Don't** fabricate film playback, attire restrictions, upload links, venue art accuracy, registry requests, or persisted RSVP responses.
