---
name: Photo-sharing client demo
description: A browser-local celebration preview using the Modern Invites purple theme for both packages.
colors:
  brand-purple: "#6b2ac9"
  ink: "#21172f"
  muted-ink: "#412c4b"
  hairline: "#d3cbf9"
  white-panel: "#fff"
  canvas: "#faf8ff"
  lilac-wash: "#e1dcf9"
  hover: "#f6f3ff"
  drop-border: "#9268dd"
  tab-ink: "#43236b"
  deep-purple: "#2c1948"
  error-ink: "#8d2944"
  error-ground: "#fff0f3"
typography:
  display:
    fontFamily: "var(--font-playfair), Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.25
  headline:
    fontFamily: "var(--font-playfair), Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: "2rem"
  title:
    fontFamily: "var(--font-playfair), Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: "1.75rem"
  body:
    fontFamily: "var(--font-inter), sans-serif"
    fontSize: "0.875rem"
    lineHeight: "1.25rem"
  label:
    fontFamily: "var(--font-inter), sans-serif"
    fontSize: "0.75rem"
    lineHeight: "1rem"
rounded:
  tab: "6px"
  control: "8px"
  tile: "9px"
  metric: "10px"
  drop: "11px"
  panel: "13px"
spacing:
  small: "8px"
  gap: "12px"
  standard: "16px"
  panel-mobile: "20px"
  section: "24px"
  panel-desktop: "32px"
components:
  button-primary:
    backgroundColor: "{colors.brand-purple}"
    textColor: "{colors.white-panel}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.white-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  task-panel:
    backgroundColor: "{colors.white-panel}"
    rounded: "{rounded.panel}"
  media-download:
    backgroundColor: "{colors.white-panel}"
    textColor: "{colors.brand-purple}"
    padding: "12px 8px"
  metric-card:
    backgroundColor: "{colors.white-panel}"
    rounded: "{rounded.metric}"
    padding: "16px 8px"
---

# Design System: Photo-sharing client demo

## Overview

**Creative North Star: "Memories of our celebration"**

This is the scoped visual system for the standalone public preview in `app/photo-sharing-demo/`. It records the approved reference adaptation as implemented in `styles/demo.module.css` and `components/`: expressive sample event names above a compact upload and browsing workspace. Soft colored ground, white panels, quiet depth and restrained controls give the task the character of a celebration invitation.

Both the simple-gallery and named-album options use the same Modern Invites purple theme. The direct URL determines the available album features, while the palette remains consistent. The fictional celebration is Alex & Sam, June 12, 2027; a notice above the header and repeated inline feedback make the preview status visible. The client portal, marketing website and individual invitations keep their own visual identities.

The simple preview is `/photo-sharing-demo`; `/photo-sharing-demo?package=album` adds named albums. These versions are selected through their direct URLs; the page displays no package switcher or prices. Selection, progress and gallery additions are simulated in React memory, with object URLs for local files. Refresh, opening the other version or Reset demo restores the sample collection. This surface has no backend, authentication, upload fetch, Supabase or R2 integration.

**Key Characteristics:**

- Centered serif event names and collection figures, paired with readable sans-serif controls.
- A narrow, responsive workspace with small metric cards and a white task panel.
- A faint diagonal ground, diffuse shadows and softly rounded rectangular forms.
- Compact square media tiles and progressively available album controls.

## Colors

The palette reuses the existing Modern Invites brand and marketing tokens from `tailwind.config.ts`, applied through the route-scoped stylesheet. Purple actions sit on pale lilac and white surfaces in both packages.

### Primary

- **Brand Purple:** event names, collection figures, active tabs, primary actions, upload symbol and focus outlines in both packages.
- **Lilac Wash / Hover:** the radial ground, tab strip and media placeholders use the wash; supporting actions and the drop area use the lighter hover tone.
- **Drop Border / Tab Ink / Deep Purple:** dashed media-selection border, inactive tab text, and translucent depth or caption contrast respectively.

### Neutral

- **Ink / Muted Ink:** primary copy and quieter instructions respectively; muted copy remains part of the readable interface.
- **Hairline:** field borders, queue divisions and the fading header rule.
- **White Panel:** upload workspace, metric cards, gallery toolbar and album cards.
- **Canvas:** shared page base, text-entry fill and media-selection fill beneath lilac washes and the diagonal pattern.
- **Error Ink / Error Ground:** recoverable errors and feedback panels.

**The Shared Purple Rule.** Both demo packages use the same Modern Invites purple palette; album availability does not change the theme.

## Typography

**Display Font:** the existing Playfair Display variable, with Georgia and serif fallbacks.

**Body Font:** the existing Inter variable, with a sans-serif fallback.

The serif gives names, headings and collection counts their invitation character. Inter keeps labels, instructions, progress and actions clear. Existing root font resources are reused.

### Hierarchy

- **Display:** event name at the frontmatter display size on mobile, increasing to (3rem) from the small breakpoint; balanced wrapping and (1.25) line height.
- **Headline:** section headings and metric values use the headline role; uploader headings begin at title size and grow at the small breakpoint.
- **Title:** gallery toolbar, empty-state headings and album names use the title role.
- **Body:** entry text, selected-file names, album descriptions and normal feedback use the body role. Longer explanations use relaxed line heights where present.
- **Label:** tabs, actions, metric labels and media captions use the label role. Supporting instructions commonly use a (1.5rem) line height. The date adds tracking of (0.15em).

**The Serif Hierarchy Rule.** Keep expressive serif type on names, headings and counts; controls and task instructions use the existing sans-serif.

## Layout

The workspace is centered with a maximum width of (732px), with no source scaling transform. The source root size is (16px). The page uses horizontal padding of (16px), increasing to (24px) from (640px), and vertical padding of (24px), then (40px). These are CSS dimensions; the known browser-zoom capture mismatch is not a sizing token.

The demo notice, header, collection metrics, tab strip and active task follow one vertical column. The upload panel uses the frontmatter mobile and desktop padding steps. Main task controls have a minimum target height of (44px); name entry may grow with its text and padding. Upload and Clear/Pause actions wrap rather than overflow. The footer follows the active task, with Reset demo and the preview attribution.

The simple option has three metric columns. The album option has two metric columns on mobile and four from (640px). Named-album cards stack on mobile and use two columns from (640px). Gallery tiles use two columns, four from (640px), and five from (768px), with the gap step between them. Album selection and New album stack on mobile, then share a row from (640px).

## Elevation & Depth

White surfaces sit quietly above the colored ground. Diffuse shadows distinguish panels and metrics without an offset or hard-edged silhouette. Hairlines provide local structure, while the header separator fades toward both ends.

### Shadow Vocabulary

- **Task panel:** `0 8px 26px theme('colors.brand.950 / 6%')`.
- **Metric card:** `0 5px 15px theme('colors.brand.950 / 7%')`.

The ground combines a (135deg) repeating diagonal with (56px) clear intervals and a (1px) faint line, then two broad radial washes. Both packages use the same Brand 200 and Brand 100 lilac washes, with a faint Brand 700 diagonal line at (3%) opacity. This subtle pattern is approved material, not a defect to remove.

## Shapes

Use the frontmatter's softly rounded rectangular family for controls, metrics, panels and media tiles. Borders are fine (1px); the media drop area uses a dashed border. The upload symbol sits inside a circular outline. Gallery tiles preserve a square media frame with cover cropping and clipped top corners; the download footer completes the rounded bottom corners (9px). Keep the form language light and compact.

## Components

### Buttons

Primary upload actions use Brand Purple, white text and medium weight. Secondary actions use a white fill, Hairline border and Ink text. Primary hover applies brightness (.92); secondary hover uses the Hover fill. Disabled primary and secondary buttons use opacity (.55) and a not-allowed cursor. Interactive elements use an accent outline (2px) offset by (4px).

### Cards / Containers

The white upload panel contains a serif title, optional guest-name input, album controls when enabled, a large drop area, explicit file limits, a sample-photo shortcut, queue feedback and actions. Metric cards use centered serif figures above quiet labels. Initial totals are four sample photos, zero videos and three sample contributors; the album package also has two sample albums. Local additions update these figures. Empty states and the gallery toolbar share the white-panel family rather than introducing another card language.

### Inputs / Fields

Fields use the Canvas fill, Hairline border and control radius. Placeholder text uses Muted Ink with full opacity. Guest name is optional. The album select is optional and belongs only to the named-album option; inline album creation uses the same fields and actions. Focus uses the shared visible outline. Errors remain inline and recoverable.

### Navigation

An equal-width segmented tab strip contains Upload and Gallery, plus Albums only when enabled. The strip has a Lilac Wash fill, a fine border and active accent-filled segments. Inactive hover becomes translucent white. Tabs support arrow keys, Home and End, use roving focus, and expose selected state semantically.

### Media Selection and Queue

The drop area has a minimum height of (192px), increasing to (208px) from (640px), with a circular upload symbol and concise instructions. Hover/dragging changes fill and border; keyboard entry exposes the same visible focus treatment. Selecting files or trying the sample does not silently submit them. Queue rows show file name and Ready, Simulating, Paused or Added status; active rows expose a native progress element. Remove and Clear apply before simulation, Pause stops an active simulation, and Add to demo gallery resumes pending items. Inline alerts explain invalid file types or limits (25 MB photos; 500 MB videos). Reduced motion skips the simulated delays.

### Gallery and Albums

Square media tiles are deliberately compact. A bottom gradient (`transparent` to Deep Purple at 75% opacity) supports white contributor captions. The four sample photographs are static imports from this route's `assets/`, copied from `app/eric-and-li/` without changing the originals; all four carry embedded provenance (four recorded, zero missing). They use the existing Next.js optimizer, lazy loading and responsive sizes. Local images use browser-only object URLs and lazy native image elements; videos use native controls and no preload. HEIC/HEIF displays a compatible-device fallback. Named albums use white list cards with a thin folder icon and serif name; opening one filters the gallery. New album is an inline form with create/cancel actions and recoverable validation. Refresh preview only reports local demo status; it does not fetch data.

Each available photo or video has a native Download link below its media frame in both versions. The footer uses White Panel, Brand Purple medium-weight label text, a small download icon, the Hover fill on pointer hover, and the shared visible focus outline. It centers its content with a (44px) minimum height and (12px 8px) padding. The contributor gradient stays inside the square media frame above this footer. The gallery hint explains that downloading keeps a copy while local additions remain browser-session content.

Sample downloads use the original same-origin static photo, while the thumbnail continues to use the image optimizer. Local downloads reuse the existing object URL. `lib/downloads.ts` supplies a safe filename: it replaces reserved characters, preserves known media extensions, derives static-image extensions when needed, and falls back to `memory.jpg` or `memory.mp4`. Downloads use the browser's native anchor behavior without upload requests, backend services or ZIP generation.

Tab and drop-area state transitions use (160ms ease) and are removed for reduced motion. No entrance choreography or decorative raster image is required.

## Do's and Don'ts

### Do:

- **Do** keep this visual system scoped to the standalone photo-sharing demo.
- **Do** preserve the (732px) workspace, responsive grids and minimum (44px) controls.
- **Do** reuse the existing Playfair Display and Inter resources.
- **Do** use the same Modern Invites purple palette for both packages.
- **Do** retain the subtle diagonal ground, metric cards, white task panel and compact gallery.
- **Do** keep guest names optional and label sample content and local simulation clearly.
- **Do** show Upload and Gallery for the simple option; add album selection, creation and Albums only for the named-album option.

### Don't:

- **Don't** present the fictional event, sample contributors or simulated additions as real event submissions.
- **Don't** require a guest account or represent self-reported names as authenticated identity.
- **Don't** imply that Refresh preview retrieves remote data.
- **Don't** use browser-zoom capture dimensions as layout tokens.
- **Don't** add new fonts, decorative raster artwork or global styling to reproduce this world.
