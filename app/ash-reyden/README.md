# Ash Reyden’s christening

Next.js invitation route: `/ash-reyden`.

Social previews use the static 1200×630 `opengraph-image.jpg`, following the opening screen’s centered teddy/rainbow, blue watercolor clouds, bunting, invitation message, name, and date. Open Graph and Twitter metadata point to the same JPEG cover, with explicit dimensions, MIME type, and HTTPS URL. The JPEG replaces the earlier PNG and its query-string URL; Messenger-specific display behavior remains controlled by Meta.

Uses the supplied blue watercolor clouds, bunting, and teddy bear/rainbow layout reference. The sample’s name and placeholder details are not used. Preserves Ash Reyden’s baby portrait, December 6, 2026 at noon, church, reception, and 26 godparents from `christening-invitations/Ash Reyden Christening/`. Content lives in `data/event.ts`.

Includes an animated, keyboard-accessible opening cover with “You are invited,” reduced-motion alternatives, a countdown, and church and reception map links supplied by the user. Refresh starts with the cover again. Calendar and sharing buttons have been removed. No RSVP responses are collected and no backend configuration is required.

After the opening cover finishes, the hero cross, message, portrait, name, date, venues, and scroll cue reveal in a staggered 1.35-second fade-and-rise sequence. The cover retains its opaque background until handoff. Reduced-motion preferences show the hero immediately; focused hero controls also become visible immediately.

The hero features Ash Reyden’s portrait in an arched white frame. The teddy/rainbow sits beside the blessing message below the countdown, in the portrait’s original section; on mobile it stacks above the message.

The program sits between the venue details and centered godparents lists. Its two activities—Church at 11:00 AM and Lunch from 12:00 PM to 2:00 PM—are maintained in `data/event.ts`; blue cards with icons use the invitation’s 1.7-second scroll reveals and watercolor cloud decorations.

The photo gallery follows the Ninong and Ninang lists and contains the five supplied photos, configured in `data/photos.ts`. Thumbnails preserve the full photo and load lazily; tapping opens a native dialog with previous/next buttons, left/right keyboard navigation, Escape to close, and focus restoration. Gallery sources are locally optimized WebP files capped at 1400px wide, with static imports and responsive Next Image sizes.

Assets are WebP derivatives of the supplied PNG artwork, preserving transparency. The portrait uses a static Next Image import and responsive sizing. Small artwork is served without generating optimizer variants. Ash Reyden’s name uses locally hosted Dancing Script at weight 600, sourced from the official Google Fonts repository with its OFL license in `assets/fonts/`. Supporting script uses the repository’s existing New Icon Script font with shared Libre Baskerville. No dependencies were added.

Verification: isolated frontend TypeScript and ESLint checks passed. An earlier version passed an isolated Next production build; later revisions have been checked with TypeScript, lint where applicable, and mobile/desktop browser checks. The isolated preview excludes private environment files and backend code. Shared Tailwind configuration produced existing warnings about ambiguous duration classes and object-based screens. No private credentials or Supabase project were accessed. This route has not been deployed.
