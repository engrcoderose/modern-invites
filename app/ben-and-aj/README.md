# Ben & AJ

Draft invitation: `/ben-and-aj`. Visual authority: Anjo and Jasmin’s actual invitation. The initial loosely inspired design was rejected by the user; the current implementation reconstructs the reference’s composition and section sequence, adapting the confirmed content, placeholder photos, and moody chocolate/olive/beige palette.

## Confirmed content

Source: AJ Tria’s Luxury Package questionnaire. January 8, 2027; Ina ng Laging Saklolo, Tagaytay; reception at Four Hills Villas and Events Place. User confirmed the processional/entrance at 2:30 PM and ceremony at 3 PM. RSVP deadline: December 18, 2026. Children welcome; no additional plus-ones; formal attire. The ceremony is **not** unplugged. No hashtag was supplied.

Story, schedule, FAQs, settings: `data/wedding.ts`. Complete family, sponsor pairings, and wedding party: `data/entourage.ts`. Photos and artwork: `data/media.ts`. Replacing media there updates all matching uses. Calendar download: `calendar/route.ts` (times in UTC, corresponding to Philippine Time).

## Pending client assets and details

- Ben and AJ’s photographs. The user explicitly authorized Vincent and Gabrielle’s placeholder photos for the draft; these are labeled in alt text and the gallery. Replace the ten placeholder images and their alt text before launch.
- Tahanan (Wedding version) audio file; do not substitute another couple’s track. No music control is shown while unavailable.
- Guest dress motif is confirmed in `dressCode` within `data/wedding.ts`: formal attire in chocolate brown, warm tan, champagne, or ivory, sampled from the supplied floral palette. The dress-code section and FAQ share this guidance.
- Photo-upload link and QR code. No fabricated QR, disabled upload control, or external upload endpoint is included.
- Confirmed venue street addresses/map pins. Current links search Google Maps by the supplied venue names.
- Optional gift note/registry; none was confirmed. No monetary gift request has been invented.

## RSVP integration

The user created the admin event and confirmed its identifier as `ben-and-aj`. `wedding.rsvpEventSlug` now connects `RsvpSection.tsx` directly to the existing shared `SmartRsvpFlow` with invited-name search. The fictional sample component and its draft notices were removed. Search, household loading, attendance responses, success, retry, and closed-RSVP handling use the existing shared APIs. Unlisted replies are disabled, matching the confirmed invitation-only guest policy; email, dietary restrictions, and message remain omitted.

No admin records or settings were created or modified. The admin event must enable invited-name search and have the intended guest list, RSVP availability, and deadline. Live event settings and submissions were not checked against Supabase, in accordance with repository boundaries. Isolated frontend checks use no private credentials or real guest responses.

Connection validation: scoped ESLint and the isolated production build/type/static-generation checks passed. A temporary localhost fixture intercepted every API call, verified the `ben-and-aj` slug, and supplied synthetic guests only. Browser checks covered an unknown name, matched invitation selection, a disabled submit button until both guests were answered, one accept/one decline, the resulting 1/1 confirmation totals, and the shared closed notice. Phone and desktop layouts were inspected, with no horizontal overflow at 320px, 390px, and 1440px. Fixture servers were stopped afterward. The design-only preview has a separate local API guard that explains live guest data is unavailable; that guard and all synthetic fixture data are outside the production invitation source.

## Asset origins

The ten photos are the public placeholders used by Vincent and Gabrielle, downloaded unchanged from `https://assets.moderninvites.com/placeholder-images/prenups/`: `Main1-1.webp` through `Main1-5.webp` and `Group1-1.webp` through `Group1-5.webp`. Generic floral artwork, petals, and program illustrations come from the requested Anjo and Jasmin reference’s public design assets. These are local, content-hashed static imports, isolated from other client folders. Their original URLs and provenance metadata accompany the assets. `data/artwork.ts` lists the artwork; `data/media.ts` assigns the photographs.

Imperial Script, Instrument Serif, and Noto Serif reuse existing licensed repository font files, self-hosted locally with their OFL notices. Inter and Mea Culpa also reuse the existing repository build’s Latin font files, with official OFL notices. No dependencies or shared image configuration were changed.

## Validation

- Scoped ESLint passed. An isolated Next production build passed compilation, strict type validation, and static page generation with no private environment files, middleware, backend routes, or Supabase access.
- Browser checks covered the envelope handoff/focus, keyboard opening, mobile menu, gallery navigation/Escape, FAQ disclosure, RSVP unknown-name feedback, normalized sample name search, attendance selection, and explicit sample completion. Console checks were clear.
- Responsive layouts were checked at 320, 390, 768, and 1440 pixels with no detected horizontal overflow. Section captures cover the reconstructed mobile and desktop layouts; all mounted photos/artwork loaded during the initial full-page traversal.
- The calendar handler was checked locally for CRLF/folding, MIME/download behavior, the 2:30 PM Philippine start, confirmed venues, and omission of an unconfirmed end time.
- Repository-wide TypeScript checking reports existing errors in unrelated `tmp/` preview projects; no Ben and AJ errors were reported. A root build was not run because it would automatically load private environment files.
- Slideshow checks covered rapid selection, pause/resume, and two full autoplay loops including last-to-first. A 110-frame screenshot sample over 37 seconds showed continuous fades with no sampled background exposure or outgoing-photo return. Sampling does not verify every display refresh.
- Actual iOS Safari and OS-level reduced-motion rendering were not available for testing; reduced-motion branches are implemented in the opening, reveal, and CSS animations.

## Reference reconstruction

The rebuilt invitation restores the reference’s transparent fixed monogram navigation, opening media frame, hero typography, countdown placement, layered photo carousel, two-photo story layout, illustrated alternating timeline, mobile sponsor/parent columns, photographic venue cards, full-height photo breaks, memory mosaic, minimal RSVP layout, and floral footer.

The opening media frame honestly shows a still while the couple’s film is pending; it contains no fake play button. The attire section keeps the reference’s scale and floral setting without copying another couple’s outfit rules. No seat finder is shown because that service was not confirmed. No hashtag, coordinator contact, gift request, or backend record was copied from the reference.

Photo crossfades adapt the repository’s corrected CSS transition pattern: outgoing layers remain opaque, incoming images decode first, hidden state is established across animation frames, completion is guarded, visited layers retain stable mounting order, and selection/visibility/reduced-motion controls prevent overlapping fades. Foreground and blurred photo backdrop use the same source/quality/sizes.

## Updated opening: supplied olive envelope reference

The user replaced the opening design with a realistic olive envelope and gold “For You” seal, then explicitly requested a beige background. The opening now uses that landscape envelope shape over `#e8ddcb`, with ivory/green floral cutouts. The rest of the accepted Anjo/Jasmin composition remains in place.

The opening motion now follows Edcel and Apreal’s actual EnvelopeIntro implementation: stationary envelope; seal fades over 350ms while moving down 20px and shrinking to .92; flap rotates to 170 degrees over 2.8 seconds with easing [.55, 0, .8, .5]; the full cover fades for .55 seconds starting at 2.25 seconds. There is no envelope shrink or rising card. The reverse face flips around Y to preserve the physical flap silhouette, and pocket shading deepens as it lifts. The scene uses the reference’s viewport-height width cap so the full hinge has room. Completion of the cover fade triggers handoff and MAIN focus; there is no independent handoff timer. Repeated activation is guarded. Reduced motion uses a 150ms fade. No backend or credential access is involved.

Three assets were made with the built-in image generation tool from the user's supplied images. The exact prompts are saved next to them:

- `assets/artwork/olive-fiber-paper-v1.webp` — material study matching the supplied olive cotton paper; optimized to a 36KB 600px texture. Prompt: `olive-fiber-paper-v1.prompt.txt`.
- `assets/artwork/gold-for-you-seal-v1.png` — isolated antique gold For You wax seal on a transparent background. Prompt: `gold-for-you-seal-v1.prompt.txt`.
- `assets/artwork/ivory-opening-florals-v1.png` — photographic white/green floral arrangement with its white background removed. Prompt: `ivory-opening-florals-v1.prompt.txt`.

The old scalloped envelope, embossed paper asset, and chocolate monogram seal have been removed from this client. Every shipping raster has embedded provenance or a matching sidecar.

Final opening validation: scoped ESLint and isolated production build passed. Browser checks at 320, 390, 768, 1280, and 1440px showed no horizontal overflow. Desktop/mobile intermediate screenshots are retained for the opening revisions; final verification checks stationary body, physical flap faces, hidden main content until completion, and focus arriving on MAIN. Keyboard activation, double-click guarding, refresh, and cached loading passed; browser warning/error logs were clear. OS-level reduced motion and iOS Safari were not available for direct verification. The preview remains running at http://localhost:3112/ben-and-aj.

## Moody romantic stationery direction

The latest user-supplied suite is the authority for the overall material and palette: espresso chocolate, muted olive, warm ivory, antique gold, fine printed borders, and restrained flowers. The requested olive envelope and beige opening stay in place. The Anjo/Jasmin section composition, confirmed event details, navigation, gallery behavior, and sample RSVP behavior are preserved.

Countdown, dress-code card, and venue cards use olive paper; gallery, photo sharing, memory mosaic, entourage, and footer use chocolate; story, timeline card, gifts, FAQ, and RSVP use warm ivory. Existing local paper texture supplies subtle fiber detail without another downloaded or generated asset. StationeryFrame supplies reusable engraved corners and double rules. Existing Noto Serif now carries the reading text, while script/display font roles remain; navigation stays Inter. Photographs receive a restrained CSS color treatment. Original photo files and crop positions are preserved.

Styling validation: scoped ESLint and isolated Next production compilation/type checks passed. Browser review covered desktop and mobile countdown, timeline, venue cards, dress-code panel, gallery, entourage, and RSVP name search; measured layouts at 320, 390, 768, and 1440px had no horizontal overflow. Long entourage names fit their columns. Dark paper uses explicit ivory reading text; original landscape gallery crops keep chocolate fill within ivory photo mounts. No database, private environment file, or Supabase access was used.

Edcel/Apreal motion adaptation validation: scoped ESLint and the isolated production build passed. Desktop and mobile painted-frame captures show a stationary envelope, continuous hinge progression, coordinated cover fade, hidden destination until handoff, and final MAIN focus. Keyboard opening, double activation, cached refresh, 320px mobile, 768px tablet, 1440px desktop, and 844x390 landscape checks passed with no horizontal overflow or browser warnings/errors. The reduced-motion branch remains a 150ms fade; OS-level reduced-motion and iOS Safari were not directly available. Preview is left closed and ready to replay at http://localhost:3112/ben-and-aj.

## Curved program timeline

Only the timeline style changes: a flowing curved line, alternating event positions, and an arrow replace the straight vertical track. The existing Wedding timeline heading, date, 2:30 PM entrance / 3 PM ceremony note, floral decoration, framed ivory card, olive background, typography, six event names, and times are retained. At the user’s subsequent request, only the six event illustrations are replaced by monochrome line icons (entrance, rings, cocktails, microphone, dinner, and party); the floral header decoration remains.

The scrolling point follows the curve's measured length through getPointAtLength, driven by the existing scroll progress/spring. SVG geometry and HTML event rows share one coordinate system across widths; fixed dots mark each event. Reduced motion keeps the static curve and dots without a moving marker. No new dependencies, assets, or backend changes are required.

Final program checks: six event icons and no event image elements; heading/date/notes/frame retained; all six confirmed times preserved. Desktop and 390/320px mobile layouts passed overflow/text checks. Browser scroll samples showed the moving point advancing on the curve (y138 to y367) and reversing (back to y149). Browser warning/error logs were clear. Scoped ESLint and isolated production compilation/type checking/static generation passed.

## Lace Our Story layout

The user's latest reference changes only Our Story: dark photographic/flower ground, an ivory paper band with scalloped lace edges, a rectangular photo overlapping the upper left, story text at right on desktop, and an antique-gold oval portrait overlapping the lower right. Mobile stacks the photograph above the complete story for readable text. The original story paragraphs are retained. At the user’s later request, the full-width photographic break after Our Story is removed so the section flows directly into the program. The oval photograph is an explicitly authorized Vincent/Gabrielle placeholder configured in data/media.ts.

New project assets were generated with the built-in image generation tool from the supplied collage, then optimized to WebP with alpha preserved:

- assets/artwork/story-gold-oval-v1.webp (193KB): antique gold frame, transparent center/exterior. Exact prompt: story-gold-oval-v1.prompt.txt and matching .webp.json.
- assets/artwork/story-ivory-lace-v1.webp (109KB): ivory scalloped openwork trim, transparent holes/exterior. Exact prompt: story-ivory-lace-v1.prompt.txt and matching .webp.json.

Source originals remain in Codex generated_images. No other invitation, backend, or private configuration was modified.

Story validation: scoped ESLint and isolated production compilation/type checking/static generation passed. Visual checks at 1440, 768, 390, and 320px found no horizontal/text overflow. All seven story paragraphs remain, ending with the existing “I do” sentence. Measured portrait clearance after the final text was positive at all checked widths (33px desktop, 169px tablet, 75px/119px mobile). The crop and frame aperture were visually inspected; browser warnings/errors were clear. The main preview is refreshed at Our Story. Actual iOS Safari and OS-level reduced motion were not available for direct verification.

## Venue watercolor integration

The ceremony and reception cards now use the two user-requested watercolor illustrations of Ina ng Laging Saklolo and Four Hills. Media is configured in data/venue-media.ts. The original full-resolution PNGs and exact generation prompts remain in assets/venues; matching content-hashed WebP source imports retain their 1448x1086 dimensions at approximately 574KB and 533KB. Next Image supplies responsive versions at default quality. Both cards show the complete 4:3 artwork without cropping or the previous illustration padding, with meaningful alt text and the original event details/map links. The temporary artwork notice is removed; precise addresses/map pins remain pending.

Venue integration checks: scoped ESLint and isolated Next production build/type validation passed. Browser review confirmed both art files loaded, stayed uncropped at 4:3, retained their original colors, and used responsive optimized URLs at default quality. Desktop cards displayed at 432px; mobile cards fit at 390px and 320px with no horizontal overflow. Warning/error logs were clear. The user’s preview is refreshed at the venue section.

## Beige light surfaces

At the user's request, pale ivory/gray-neutral surfaces now use warm beige #e8ddcb, shared with the opening screen. The paper and cream tokens reference the same beige; the secondary sand surface is a deeper beige #e0d2bb. Paper grain on light panels is reduced to avoid a gray cast. This updates RSVP, story paper, the timeline card, FAQ, gifts, attire surround, and matching light UI surfaces. Olive/chocolate sections and readable ivory text are retained.

## Brown mail opening

The user's latest opening reference replaces the oversized corner florals and plain centered envelope with a compact mail composition: You have mail from, Ben & AJ in editorial serif, a textured brown envelope with its gold seal, small florals tucked behind the envelope, and Click to open below. The follow-up request keeps the envelope level rather than slanted. Beige remains the background. Brown material is applied through scoped CSS color/luminosity blending of the existing paper texture; no new asset or dependency is required.

The approved 2.8-second stationary-body flap animation, .35-second seal release, and .55-second cover fade after 2.25 seconds are preserved. Heading and prompt clear promptly when opening; completion still controls the handoff and focus. The envelope and prompt are one keyboard-accessible button with a guarded repeated-click path. Reduced motion retains the short fade.

The opening now uses the user's brown watercolor bouquet in front of the lower-left envelope corner and cosmos stems behind the right. Built-in image_gen removed the baked-in checkerboard backgrounds; transparent optimized assets are `assets/artwork/brown-opening-bouquet-v1.webp` and `assets/artwork/brown-opening-cosmos-v1.webp`. Matching `.prompt.txt` files record the extraction prompts. The envelope stays level. Decorative flowers do not intercept clicks. The countdown section's background is #636B2F, as requested.

Brown floral validation: scoped ESLint and the isolated production build passed. Desktop 1280x720, mobile 390x844, and landscape 844x390 screenshots showed the level brown envelope with both transparent cutouts and no horizontal page overflow. Clicking the prompt completed the handoff to visible MAIN with focus restored; keyboard activation began opening, and browser warning/error logs were empty. The existing user preview tabs were refreshed and left at the closed cover. No credential files or backend were used.

## Floral plaque countdown

The latest supplied countdown reference replaces the green section with embossed ivory paper, a horizontal chocolate lace trim, the user's gold-edged floral plaque, and mirrored burgundy calla lilies in the lower corners. The heading reads “Counting down to forever.” The live date calculation, visibility-aware timer, reduced-motion reveal, and Save the date calendar download remain in place. Text scales with the plaque, and all decorations are hidden from assistive technology.

Project assets:
- `assets/artwork/embossed-floral-paper-v1.webp` — supplied background, reused from Dress code.
- `assets/artwork/countdown-gold-plaque-v1.webp` — supplied transparent plaque, optimized without generation.
- `assets/artwork/countdown-brown-lace-v1.webp` — transparent lace extraction, trimmed and rotated horizontally.
- `assets/artwork/countdown-burgundy-lilies-v1.webp` — transparent lily extraction; original burgundy and green colors retained.

The lace and lilies use built-in image_gen background extraction. Exact prompts are saved in `assets/artwork/countdown-brown-lace-v1.prompt.txt` and `assets/artwork/countdown-burgundy-lilies-v1.prompt.txt`. Optimization preserves alpha; no new dependencies were added. The images load lazily through the existing Next image optimizer, except the small repeating lace texture.

Validation: scoped ESLint and the isolated production build passed. Painted desktop 1280px, tablet 768px, and phone 390px/320px checks showed the supplied composition and readable timer labels; the 320px timer has no text or horizontal page overflow. The seconds updated normally during the review, the calendar link retains its existing local endpoint, all countdown images loaded, and browser warning/error logs were empty. Preview tabs were refreshed and left at the opening. No private environment files or backend services were accessed.

## Capture the love cartouche

The supplied design replaces the prior plain photo-sharing section with a cream scalloped oval, olive and chocolate script heading, original-color white lily above the left edge, and the user's framed floral collage below the right edge. `sharing-cream-oval-v1.webp` optimizes the previously generated blank shape; CSS turns it horizontally. The two supplied transparent decorations are `sharing-white-lily-v1.webp` and `sharing-framed-florals-v1.webp`. The exact supplied dark brown fabric is saved as `sharing-brown-velvet-v1.webp` and rotated 90 degrees in the background layer, with no color filters.

The ceremony copy remains unchanged and explicitly occupies two lines below 640px. The outlined square says “QR code to follow”; no fake QR or upload destination is supplied. `pending.photoUploadUrl` remains the existing integration point for the future Share your photos link.

Validation: scoped ESLint and the isolated production build passed. Desktop and 390px/320px painted views confirm the layered artwork, original colors, and landscape background. On both phone widths the message height is two line-heights, with no text/page overflow and positive clearance above the QR square. All artwork loaded, and browser warning/error logs were empty. Existing preview tabs were refreshed and left at the closed opening. No credential files, backend services, or new dependencies were used.

## Real Love Story photographs

The user's four supplied Ben and AJ photos now replace the story placeholders: John Dimain-1561 is the main proposal print, _MG_0215 is the gold oval portrait, John Dimain-1566 is the decorative backdrop, and John Dimain-1589 is a small overlapping ring-detail print. The approved lace band, complete seven-paragraph story, and framed portrait remain. Other invitation sections still use their previously approved placeholder photos.

Assets live in `assets/photos/story/`, with placement and meaningful alt text in `data/story-media.ts`. The originals remain untouched. Auto-oriented WebP copies have a maximum 1600px edge at quality 85; source metadata is omitted. Original total: 62,441,813 bytes. Optimized total: 667,784 bytes (about 98.9% smaller for these four source files). Per-file measurements are in `assets/photos/story/optimization.json`. Responsive Next image sizing and lazy loading remain in use; no shared image configuration changed.

Validation: scoped ESLint and the isolated production build passed. Desktop, 768px tablet, and 390px/320px mobile reviews verified crops, all four image loads, seven story paragraphs, and no horizontal overflow. The oval portrait keeps both faces visible without the placeholder's excessive zoom. Browser warning/error logs were empty. Existing preview tabs were refreshed; no private environment or backend services were accessed.

## Real full-screen hero slideshow

The ten supplied `AB_PRENUP` photographs now replace the hero slideshow placeholders. The user chose full-screen, couple-safe photos on mobile while retaining all ten on desktop. Phones below 768px and portrait viewports at or below a 4:5 aspect ratio use AB_PRENUP-18, -62, -67, and -69, with individually centered crops. Other viewports show all ten. Both layouts use full-bleed cover images with no blurred backdrop or image bands. The mobile title is compact and sits below the faces. Compact previous/next, count, and pause/resume controls fit small screens; keyboard arrows remain supported.

`data/hero-media.ts` contains photo order, alt text, responsive sources, and focal positions. Optimized assets are isolated in `assets/photos/hero/`; `optimization.json` records original sizes, crop rectangles, and output dimensions. Originals remain untouched. Desktop sources have a maximum 2400px edge; mobile variants fit within 1200x1600, at WebP quality 85. Original files total 78,587,092 bytes; desktop sources total 1,194,238 bytes, and the four selected mobile sources total 311,370 bytes. Alternate mobile crops are retained as preparation assets, without being downloaded by the selected mobile slideshow. These measurements describe these source files, not account-wide Vercel savings.

The browser selects mobile/desktop artwork through native picture sources and the existing Next image optimizer. Accurate sizes account for full-height cover cropping. Only the first slide mounts initially; later photos mount and decode incrementally. The existing CSS crossfade keeps the outgoing image opaque until the incoming fade completes, retains stable mounted layers, and respects reduced motion. No shared optimizer, cache TTL, backend, or other client project changed.

Validation: scoped ESLint and the isolated production build passed. Full-screen crops and source selection were reviewed at 320px and 390px phone widths, 768px portrait tablet, and 1280px desktop, without horizontal overflow. Each of the four mobile photos keeps both faces visible and centered. Autoplay covered multiple complete mobile and desktop cycles, including last-to-first transitions. Captured painted frames around two desktop wraps showed no outgoing-image reversal after completion; the settled frames remained identical. Rapid keyboard selection, pause/resume, cached source loading, and the existing three-photo memory slideshow were checked. Browser warning/error logs were empty. Actual iOS Safari and OS-level reduced-motion rendering were not available; reduced-motion handling remains in the existing hook. Preview tabs were refreshed at the opening, and no private environment files or Supabase services were used.

## Real photographs in the gallery after countdown

The ten photos supplied in Photo Gallery 1 now populate the framed carousel immediately after the countdown. Static imports, order, and meaningful alt text are in `data/gallery-one-media.ts`; optimized sources are in `assets/photos/gallery-one/`. Other galleries retain their existing content. Originals remain untouched. Auto-oriented, metadata-free WebP copies use a maximum 2000px edge and quality 85. The original total was 138,959,263 bytes; optimized sources total 2,609,508 bytes. Per-file measurements are recorded in `optimization.json`.

Responsive Next image sizes match the framed cards and the portrait preview's actual viewport limits. The existing framed composition, lazy loading, manual controls, swipe handling, keyboard navigation, and native dialog are preserved. No dependencies or shared optimizer settings changed.

Validation: scoped ESLint and the isolated production build/type checks passed. All ten photos loaded successfully; desktop and 390px/320px mobile reviews confirmed intact portraits and no horizontal overflow. Pagination, last-to-first navigation, Home/End, preview navigation, Escape, and focus return were checked. Observed optimized widths were 256px for a mobile card, 384px for a desktop card, and 640px for the desktop portrait preview. Browser warning/error logs were empty. User preview tabs were refreshed, and no private environment files or backend services were accessed.

## Real photo after the timeline

The photo break immediately after Wedding timeline now uses the supplied P1705354 photograph of Ben and AJ holding hands on a city street. The matching original was located in Downloads/New folder/Photo-breaks because the supplied archive path was unavailable. Its optimized static import and alt text are isolated in data/photo-break-media.ts. The original remains untouched; the 19,363,882-byte JPEG becomes a 2400x1600 WebP at quality 85, measuring 1,041,582 bytes.

Only this photo break uses a 3:2 frame below 640px to retain the full couple in the landscape composition. Tablet and desktop retain the existing full-height treatment, focal position, and motion. Other photo breaks and opening media are unchanged. Responsive sizes account for the shorter mobile frame.

Validation: scoped ESLint and isolated production build/type checks passed. Painted views at 390px mobile, 768px portrait tablet, and desktop confirmed the replacement loaded and both faces remained visible. The phone shows the full photograph; no horizontal overflow or browser warning/error logs were observed. The local preview was refreshed. No private environment files or backend services were accessed.

## Real photo break after the entourage

A new photo break between Entourage and Venues uses the supplied P1705654 photograph of AJ and Ben seated outside a shop. The matching original was located in Downloads/New folder/Photo-breaks because the archive path supplied in the request was unavailable. It is a static import in data/photo-break-media.ts with meaningful alt text and a 43% horizontal focal point. The untouched 21,593,153-byte JPEG was optimized to a 2400x1600 WebP at quality 85, measuring 1,019,302 bytes. Its measurements are in assets/photos/photo-breaks/p1705654-optimization.json.

The existing PhotoBreak component provides full-height desktop presentation, lazy responsive image loading, and motion. The mobile 3:2 frame preserves both people in the landscape photograph. Scoped ESLint and the isolated production build/type checks passed. Painted desktop and 390px phone checks confirmed the photo loads directly after the entourage and before the venue section, with both faces visible and no horizontal overflow. Browser warnings/errors were empty, preview tabs were refreshed, and no private environment or backend services were accessed.

## Moving photo strip after venue details

The eight photos supplied in Landscapes now appear in one continuously moving framed row between Venues and Dress code, under Moments with you. The source photographs are portrait-oriented; their full 2:3 compositions are preserved. An initial two-row design was reduced to a single row at the user's request. Static imports and meaningful alt text are in data/photo-strip-media.ts, the section is MovingPhotoStrips.tsx, and its scoped animation styles are photo-strips.module.css. Duplicate copies create the seamless loop and are hidden from assistive technology.

Auto-oriented WebP sources at quality 85 and a maximum 1600px edge total 951,176 bytes, compared with 81,219,721 bytes for the originals. Original files remain untouched. Measurements live in assets/photos/landscapes/optimization.json. Images mount only near the section and load lazily through the existing responsive Next image optimizer; hidden initial page content does not request the strip photos. No dependency, shared optimizer setting, or backend changed.

Pause/play, hover pause, keyboard focus pause, and horizontal keyboard/manual scrolling are supported. The animation pauses when offscreen or the page is hidden. The reduced-motion CSS removes movement and duplicate copies, retaining a manually scrollable row.

Validation: scoped ESLint and isolated production build/type checks passed for the final single-row version. Desktop and 390px phone views show exactly one track and all eight unique photos, with no horizontal page overflow. The pause/play control and continued movement were verified after removing the second row; browser warnings/errors were empty. Before the row reduction, keyboard scrolling, offscreen pause, and a complete loop were also checked. Reduced-motion behavior was checked in the scoped CSS, without OS-level emulation. Preview tabs were refreshed.

## Real white-outfit photos in the framed slideshow

The ten supplied white-landscapes photos replace the placeholders in Photo memories after Dress code. Static imports, meaningful alt text, order, and focal positions are in data/photo-memories-media.ts. The existing blurred backdrop, foreground frame, incremental decoding, CSS crossfade, autoplay, keyboard navigation, pause/resume, and reduced-motion handling remain. Compact previous/count/next controls handle the ten photos; automatic compact controls stay at bottom-6 so they clear the mobile foreground image, while the explicitly compact hero controls retain bottom-20.

The originals remain untouched. Auto-oriented, metadata-free WebP sources use quality 85 and a maximum 2000px edge. The original total was 140,007,510 bytes; optimized sources total 1,774,806 bytes. Per-file measurements live in assets/photos/white-landscapes/optimization.json. The same optimized responsive version serves the foreground and blurred layer. Other galleries and shared optimizer settings are unchanged.

Validation: scoped ESLint and isolated production build/type checks passed. All ten photos loaded; desktop and 390px/320px phone views confirmed the new images, full mobile framing, clear controls, and no horizontal overflow. Foreground and backdrop requested the same optimized URL (observed 640px desktop and 384px mobile). Two complete autoplay cycles included last-to-first transitions; intermediate painted crossfades and settled photos were reviewed, and rapid keyboard selection plus pause/resume passed. No transition implementation changed. Browser warning/error logs were empty. OS-level reduced-motion rendering was not emulated; its existing behavior remains. User preview tabs were refreshed. No private environment files or backend services were accessed.

## Footer flowers removed

At the user's request, the footer's floral meadow is removed. Its image import/export, viewport/visibility hooks, and unused sway animation CSS are removed as well. The couple names, date, message, heart, Back to top link, and creator credit remain, with a smaller gap beneath the link. Scoped ESLint and isolated production build/type checks passed. Desktop and 390px phone reviews confirmed no footer image or horizontal overflow, preserved text/links, and empty browser warning/error logs. Preview tabs were refreshed.

## Taller moving photo strip

The single photo strip now uses frames from 180px to 300px wide, preserving the 2:3 portrait ratio. Frames are 270px tall on phones and up to 450px on larger screens, about 40% taller than before. Responsive image sizes match the larger frames. Scoped ESLint and isolated production build/type checks passed. Desktop frames measured 281.6x422.4px and 390px phone frames measured 180x270px; portraits loaded fully, motion and pause/play worked, and no horizontal overflow or browser warnings/errors were observed. Preview tabs were refreshed.

## Seat finder section

A new SeatFinder section appears immediately before RSVP, with a Seat Finder entry in desktop and mobile navigation. It uses the invitation's beige stationery, deep olive engraved frame, olive surround, expressive heading, and confirmed reception venue. The existing StationeryFrame and Reveal components are reused; no assets or dependencies are added.

No published seating URL or confirmed assignments were provided. Find my seat is disabled with an associated Seating details coming soon message. Set pending.seatFinderUrl in data/wedding.ts to a confirmed published URL to enable the external link. No table assignments, guest records, backend routes, or database identifiers were invented, and no Supabase or private environment access was used.

Validation: scoped ESLint and the isolated production build/type checks passed. Desktop and 390px/320px phone views confirmed the card, text wrapping, unavailable state, and absence of horizontal overflow. Desktop navigation scrolls to the section beneath the fixed header; mobile navigation closes and reaches the same section. The 768px viewport also had no horizontal page overflow. Browser warning/error logs were empty, and local preview tabs were refreshed.

## Gallery duplicate entries removed

The user-identified P1705677 night-market pose and AB_PRENUP-216 teal-lit portrait are removed from gallery-one-media.ts. The gallery after countdown now contains eight photos; the amber-lit portrait and P1705674 night-market pose remain. Original and optimized asset files are retained, while removed entries are no longer imported into this gallery. Other sections are unchanged.

Validation: scoped ESLint and isolated production build/type checks passed. Browser checks confirmed eight pagination buttons, last-to-first keyboard navigation, absence of the removed images, and a working enlarged viewer announcing Photograph 2 of 8. Mobile layout had no horizontal overflow; browser warning/error logs were empty. Preview tabs were refreshed.

## Real photo break after Gifts

The photo break immediately after Gifts now uses P1706002, the supplied real photograph of Ben and AJ seated outside a restaurant at night. The matching original was located in Downloads/New folder/Photo-breaks because the supplied archive path was unavailable. Its static import, meaningful alt text, and centered focal position are in data/photo-break-media.ts. The original remains untouched. A quality-85 WebP at 2400x1600 measures 995,880 bytes, compared with the original 20,469,111 bytes. Measurements are in assets/photos/photo-breaks/p1706002-optimization.json.

The existing full-height desktop presentation and motion are preserved; the mobile 3:2 frame displays the landscape composition. Scoped ESLint and isolated production build/type checks passed. The desktop painted view confirmed both faces; the mobile image loaded in a 375x250 frame with no horizontal page overflow. Observed optimized requests were 1920px desktop and 640px mobile. Browser warnings/errors were empty, and preview tabs were refreshed. Other photo breaks are unchanged; no private environment files or backend services were accessed.

## Real photo break after Other Details

The photo break between Other Details and FAQ now uses the supplied P1705404 image of Ben and AJ walking beneath red lanterns. The matching original was located in Downloads/New folder/Photo-breaks because the archive path supplied in the request was unavailable. Its static import, alt text, and 52% horizontal focal point are in data/photo-break-media.ts. The original remains untouched. A quality-85 WebP at 2400x1600 measures 1,161,470 bytes, compared with the 20,051,826-byte original. Measurements are in assets/photos/photo-breaks/p1705404-optimization.json.

The desktop retains full-height presentation; phones use the existing 3:2 landscape frame to show both people fully. Scoped ESLint and the isolated production build/type checks passed. Desktop and 390px phone painted views confirmed both people, correct placement before FAQ, successful loading, and no horizontal overflow. The mobile frame measured 375x250px. Observed optimized requests were 1920px desktop and 640px mobile. Browser warnings/errors were empty, and preview tabs were refreshed. No private environment files or backend services were accessed.

## Missing desktop photo before Entourage repaired

The reported blank photo break was reproduced in the development preview on port 3000 at 1920x960. Its 1920px WebP optimizer response returned HTTP 200 and a cache HIT but contained only 720,896 bytes; the RIFF header declared 1,041,582 bytes. Sharp could not decode that truncated response. The source image and JPEG response were intact, and the isolated production preview served a valid WebP. The other three photo breaks passed WebP decoding checks at mobile and desktop widths.

The intact P1705354 source is now imported as p1705354-v2.webp, replacing the v1 source filename and therefore bypassing the corrupt server/browser cache entry with a stable new URL. Photo bytes, original JPEG, crop, quality, layout, and shared 31-day cache TTL are unchanged. The optimization script now writes to a temporary file and renames the completed image before publication, preventing partially written preparation assets from being imported.

The repaired 640px and 1920px WebP URLs returned 200 and passed full pixel decoding; the cached 1920px result was 451,776 valid bytes. Painted development checks confirmed the photo was visible before Entourage, including after reloading the page. Source lint passed. The development preview reported pre-existing hero/Motion positioning warnings; these are unrelated to the corrupted image response and were left outside this fix. No private environment files, credentials, or Supabase services were accessed.
The isolated production build/type validation also passed, and the refreshed production preview served the new desktop WebP URL successfully. Existing preview tabs were refreshed.

## Selected strip photos and header removed; continuous motion restored

At the user's request, AB_PRENUP-87 and AB_PRENUP-98 are removed from photo-strip-media.ts, leaving six photos in the moving row. The visible Moments with you heading and pause bar are removed. A screen-reader heading and keyboard-focus-only pause/play button preserve accessible labeling and an explicit way to stop the animation without a persistent header. Optimized source assets remain available but are no longer imported into this strip.

The user's subsequent report that the row was stationary was reproduced: data-running was true, but the viewport hover/focus CSS forced animation-play-state to paused. Those automatic hover/focus pause rules are removed. The animation now continues under the pointer and with the row focused, while explicit pause/play, offscreen/hidden-tab pause, and reduced-motion behavior remain.

Validation: scoped ESLint and isolated production build/type checks passed. Desktop development checks observed the same focused row change from paused to running after the CSS fix, with changing transforms and painted photo positions. The keyboard-only button appeared on focus and successfully paused/resumed movement. A 390px phone check confirmed six unique photos, neither removed portrait, the hidden heading, continuing animation, and no horizontal page overflow. The isolated preview was refreshed; no private environment files or backend services were accessed.

## Larger foreground image in Photo memories

The framed slideshow's foreground now spans 92vw on phones, 80vw on tablets, and 68vw on desktop, capped at 1200px instead of 800px. Its section reserves enough height for the larger photo and separate controls. Responsive sizes match the new frame and remain shared with the blurred backdrop. The hero's unframed layout, source photos, crops, image quality, and crossfade logic are unchanged.

Validation: scoped ESLint and the isolated production build/type checks passed. The foreground measured 1200x675px at 1920px desktop, 614x346px at 768px tablet, and 359x239px at 390px phone. Checks at 320px and 600px also had no horizontal overflow; controls cleared the foreground by at least 16px across the tested sizes. Painted desktop and phone views confirmed the enlargement and image loading; switching slides retained the new frame. Both local preview tabs were refreshed. No private environment files or backend services were accessed.

## Seat Finder moved before the final gallery

At the user's request, SeatFinder now appears immediately before MemoryMosaic. The closing order is FAQ, Seat Finder, final photo gallery, then RSVP. The earlier gallery after the countdown and all section content remain unchanged. Scoped ESLint and isolated production build/type checks passed. Desktop and 390px phone navigation reached the moved section; DOM checks confirmed one Seat Finder, its next sibling gallery-break, and RSVP following the gallery. Mobile had no horizontal overflow. Preview tabs were refreshed.

## Hero controls changed to dots only

The hero slideshow now uses a centered row of clickable dots, replacing its previous/next icons, numeric counter, pause/play button, and pill background. It shows four dots for the couple-safe mobile set and ten for desktop. Each dot has a 44x24px target, an accessible photo label, active-state indication, and keyboard focus outline. The dot row remains 16px above the scroll cue.

A client-local dotsOnly option scopes this change to the hero. Selecting a hero dot or using arrow keys no longer permanently pauses autoplay when no visible resume button is present. The framed Photo memories slideshow retains its existing controls and manual-selection pause behavior. Crossfade timing, image decoding, stable layers, source selection, and reduced-motion handling are unchanged.

Validation: scoped ESLint and isolated production build/type checks passed. The mobile hero completed two full autoplay loops after dot selection, including last-to-first transitions. Desktop dot selection reached photo 10, autoplay wrapped to 1 and continued, and keyboard navigation also allowed autoplay to continue. At 320px, the four-dot row measured 108px wide with no horizontal overflow or SVG icons in the hero controls. Desktop had ten dots and 16px clearance above the scroll cue. The other slideshow still displayed Resume slideshow after manual selection. Browser error logs were empty. Preview tabs were refreshed; no private environment files or backend services were accessed.

## Four strip portraits moved into the hero

AB_PRENUP-85, -92, -101, and -125 now appear in the hero and are removed from the moving strip. The hero retains its existing photos, bringing desktop to fourteen slides and the couple-safe mobile set to eight. Desktop source WebPs are 2400x3600 at quality 85 (263–631 KB each); three mobile sources reuse the existing smaller assets. The shoulder-resting portrait has a separate 1600px-tall mobile crop that removes excess empty wall above the couple. Originals remain untouched. Desktop focal points are adjusted per portrait, and the dots have an explicit content width to keep all eight mobile targets on one row.

The moving strip retains AB_PRENUP-19 and P1694636. Its group repeats those two photos to fill wide screens before the seamless duplicate, with decorative repetitions hidden from assistive technology and omitted in reduced motion. No additional image files are fetched for repetitions.

Validation: scoped ESLint and isolated production build/type checks passed. Painted checks covered all four desktop and narrow-phone portraits, including the close portrait at 320px and 390px. Both faces remained visible. At 320px all eight dots shared one row; tablet checks at 768px showed eight slides and no horizontal overflow. Autoplay continued after selection and wrapped from the final photo to the first. The remaining strip showed only its two unique photos, no gaps, and a running transform changing from -324px to -694px. Browser error logs were empty. Both preview tabs were refreshed. No private environment files or backend services were accessed.

## Hero and strip swap photos across screen sizes

The hero and moving strip now use complementary photo sets. Phones and portrait tablets show the eight couple-safe hero photos, with the six wider hero compositions in the strip. Desktop shows those six wider compositions in the hero and the eight portrait compositions in the strip. AB_PRENUP-19 and P1694636 remain in the strip at both sizes, giving eight unique strip entries on mobile and ten on desktop. The shared usePortraitViewport hook keeps both sections on the same existing width/aspect-ratio breakpoint when resizing or rotating.

Strip cards retain the existing responsive height while following each image's natural aspect ratio. Wider photos therefore keep their full composition instead of being cropped into portrait frames. Responsive sizes match these widths. Existing optimized images are reused; no new assets or dependencies were added. Lazy loading, continuous movement, keyboard pause/resume, and reduced-motion styles remain in place.

Validation: scoped ESLint and isolated production build/type checks passed. Browser checks at 320px, 390px, 768px portrait, and 1920px confirmed the expected hero/strip counts and no horizontal page overflow. Painted phone and desktop views showed the complementary photos in their matching frame shapes. Visible desktop photos loaded successfully; the strip's running transform changed over time. Keyboard activation paused and resumed the strip, and browser error logs were empty. Both preview tabs were refreshed. No private environment files or backend services were accessed.

## Full-screen slideshow after FAQ

AfterFaqSlideshow now appears immediately after FAQ and before Seat Finder. It contains the supplied seven photos, in order: P1694672, P1694854, P1705769, P1694765, P1705199, P1694669, and P1705764. All seven are retained on every screen. The user chose full-screen mobile crops with adjusted positions. The section is 100svh with edge-to-edge object-cover photos, individual focal points, seven clickable dots, arrow-key navigation, and a keyboard-focus-only pause/resume control.

The existing crossfade component now accepts an optional slideDurationMs. This section requests 3000ms and counts its existing one-second fade within that duration. Other slideshows retain their previous timing. Decoding, outgoing-layer coverage, stable visited layers, offscreen/hidden-tab suspension, retry behavior, and reduced-motion handling are retained. Images are mounted incrementally rather than preloading all seven at page entry.

Quality-85 static WebP sources are 2400x1600 for desktop and 960x1600 for mobile, with mobile crops selected from the originals. The restaurant crop was revised to show AJ's face. Originals remain untouched. Desktop sources measure approximately 969–1166 KB and mobile sources 403–468 KB, compared with approximately 20–22 MB originals. Exact measurements and crop coordinates are in assets/photos/after-faq/optimization.json. Files were written atomically before importing.

Validation: scoped ESLint and isolated production build/type checks passed. Browser checks confirmed placement, seven dots, full viewport height, successful mobile/desktop image loading, and no horizontal overflow at 320px, 390px, 768px portrait, and 1920px. Painted mobile crops were inspected, including the revised restaurant and train-walking photos. Full desktop autoplay loops included the last-to-first transition; a cached loop and the mobile loop measured approximately 2.94–3.10 seconds between changes. Rapid dot selections, arrow navigation, and keyboard pause/resume worked. Browser error logs were empty. Both preview tabs were refreshed. No private environment files or backend services were accessed.

## Final gallery replaced with the supplied 26 photos

The final MemoryMosaic between Seat Finder and RSVP now uses all 26 photographs from the supplied AjBenPrenup folder. Its client-local data is in data/final-gallery-media.ts. The two portrait staircase compositions lead the tall desktop tiles; the remaining photos follow their filename order. The old sample-gallery data and draft placeholder notice are removed. Image references still used by the opening, venue background, and RSVP are retained.

The existing ten-tile preview displays nine photos plus a +17 tile. That tile now opens photograph 10 of 26 and includes its covered photo in the remaining count, preventing the first hidden image from being skipped. All 26 are available in MemoryViewer. Viewer sizes now account for image aspect ratio and the existing height cap, while keeping object-contain presentation and loading only the selected full photo.

The original 377,382,441 bytes were converted to 12,474,964 bytes of quality-85 WebP sources with a maximum 2400px edge. Static imports retain content-hashed URLs; Next Image supplies smaller responsive versions. Originals remain untouched. All 26 original hashes were distinct and all optimized files passed full pixel decoding. Measurements are recorded in assets/photos/final-gallery/optimization.json.

Validation: scoped ESLint and isolated production build/type checks passed. Desktop and 390px phone painted views showed the real mosaic and working enlarged photos. The +17 tile opened 10 of 26; End reached the final restaurant photo, Home reached the first portrait, previous/next wrapped between 1 and 26, and Escape restored focus to the opener. The mobile viewer showed 3 of 26 and loaded a 384px responsive image; desktop samples used 640px portrait and 1080px landscape versions. Checks at 320px, 390px, 768px, and 1920px had no horizontal overflow. Browser error logs were empty and both preview tabs were refreshed. No private environment files or backend services were accessed.

## Duplicate and unused image cleanup

Removed 23 unused image assets and nine associated sidecar reports, including obsolete placeholders, removed gallery entries, unused mobile hero variants, and superseded venue PNG sources. Consolidated three same-composition portrait resolution copies into their existing full-resolution static imports. Next Image still selects responsive widths; the three shared portraits requested 640px images on the tested phone viewport. Hero color treatment is preserved independently of whether a separate mobile source exists.

The veranda sample photo now appears only in RSVP; its repeated decorative background in OpeningMedia is removed. All 26 final-gallery photos remain. Similar poses were visually compared and retained where they are distinct frames. Required mobile crops, desktop sources, blurred slideshow backdrops, and decorative strip loop copies remain.

Client image assets decreased from 145 to 119 files, removing 15,672,367 image bytes (approximately 15.7 MB) from the invitation asset directory. Removed files and original reports are recoverable in the ignored tmp/ben-aj/image-cleanup-20261204 directory, with manifests for the unused files and duplicate-renditions batch. Downloaded originals remain untouched.

Validation: the final asset audit found no unused images, byte-identical duplicates, or missing image imports. Scoped ESLint and isolated production build/type checks passed. Mobile checks at 320px and 390px and desktop checks at 1920px confirmed image loading, preserved hero treatment, and no horizontal overflow. The moving strip loaded its visible photos, the +17 gallery tile opened 10 of 26, and End reached the final photo. Browser error logs were empty and both preview tabs were refreshed. No private environment files or backend services were accessed.

## Real couple photos for the video area and venue background

OpeningMedia now uses AB_PRENUP-12, showing Ben and AJ seated together beside the studio windows. Its caption retains “Pre-wedding film to follow” and no longer labels the photo as a placeholder. The venue background uses AB_PRENUP-23 with an 85% horizontal focal point behind the existing dark overlay and venue cards. Both are distinct frames from the supplied Gallery folder and do not repeat existing photo placements.

Quality-85 static WebP sources measure 148,056 and 102,442 bytes at 2400x1600, compared with 14,512,796 combined original bytes. Measurements are recorded in assets/photos/section-backgrounds/optimization.json. Originals remain untouched. The two superseded sample assets and their sidecars are recoverable in the ignored tmp/ben-aj/replaced-section-placeholders-20261204 directory; the RSVP photo is unchanged.

Validation: scoped ESLint, isolated production build/type checks, and the image-reference audit passed. Painted checks at 390x844 and 1920x960 confirmed both replacements, loading, readable venue content, and no horizontal overflow. The phone poster requested a 384px image and the decorative venue background requested 640px. Browser error logs were empty, and both local preview tabs were refreshed. No private environment files or backend services were accessed.

## Real couple portrait in RSVP

The RSVP sample photo is replaced with AB_PRENUP-61, a distinct studio frame of Ben and AJ embracing beside the windows. A prepared 2:3 crop keeps both faces and their embrace in the existing portrait mount on phones and desktop. The 1200x1800 quality-85 WebP measures 117,938 bytes, compared with the 7,611,294-byte original. Crop coordinates and measurements are in assets/photos/section-backgrounds/optimization.json. Original files remain untouched.

The superseded veranda sample and sidecar are recoverable in ignored tmp/ben-aj/replaced-rsvp-placeholder-20261204. RSVP content and form behavior are unchanged. Scoped ESLint, isolated production build/type checks, and the asset audit passed, with no unused images, exact duplicates, or missing image references. Painted checks at 390x844 and 1920x960 confirmed both faces, successful loading, and no horizontal overflow. The phone requested a 384px image; browser error logs were empty. Both preview tabs were refreshed. No private environment files or backend services were accessed.

## Photo strip slows on hover

Mouse or pen hover over the photo row now eases the CSS drift to 25% playback speed over 350ms. Pointer exit restores normal speed with the same easing. The existing CSS animation keeps its current loop position through updatePlaybackRate, avoiding the position jump caused by changing animation-duration. The existing Motion dependency interpolates only the playback rate. Touch pointers do not activate hover slowdown. Explicit pause/resume, offscreen and hidden-page suspension, and reduced-motion CSS remain in place.

Validation: scoped ESLint and isolated production build/type checks passed. Desktop movement measured approximately 52.2 pixels/second normally, 13.0 while hovered, and 52.0 after pointer exit. The row kept moving under hover. Keyboard pause held the exact transform across observations, and resume restarted movement. A 390px phone layout remained running with no horizontal page overflow. Browser error logs were empty and both local preview tabs were refreshed. Physical touch-device and reduced-motion emulation were not run for this change. No private environment files or backend services were accessed.

## Supplied monogram and beige navigation

The supplied AJ & BEN arch monogram replaces the previous CSS lettering in navigation and Hero. The imagegen skill prepared transparent brown artwork and a warm-ivory version for dark surfaces, preserving the arch, intertwined initials, and name line. The original upload remains untouched. Client-local static PNG assets are in assets/monogram at 512x768; brown measures 107,484 bytes and ivory 135,314 bytes. Alpha transparency and the artwork were inspected against beige and chocolate backgrounds.

Navigation now remains beige at the top, after scrolling, and in the expanded mobile menu, with dark text and icons. The original brown color is used in navigation; the ivory artwork is used over the hero photos. The header is 80px tall, matching the existing 5rem section offset, and mobile-menu height accounts for this header. The obsolete scroll color state/listener and CSS letter monogram are removed. Responsive image sizes match the 48px navigation frame and 64px/112px hero frames.

Validation: scoped ESLint and isolated production build/type checks passed. Painted mobile and desktop views confirmed transparent artwork, beige navigation, dark menu controls, and the ivory hero version. The mobile menu opened, selected RSVP, closed, and landed approximately 81px below the top. Checks at 320px, 390px, and 1920px had no horizontal overflow. Both monogram sources loaded, browser error logs were empty, and local preview tabs were refreshed. No private environment files or backend services were accessed.

## Scrolling effects adapted from the reference invitation

Studied https://jpandalyssawedding.loveandcrafts.website/#home in the browser. Observed fade-up reveals around 1.1 seconds, staggered content, floating floral decorations with small twinkles, slow alternating photo zooms, and a curved timeline line that draws with scrolling. The implementation adapts those behaviors to Ben and AJ's existing design and assets; no reference artwork, content, music, or page layout was copied.

Reveal now prepares offscreen content with immediate hidden styles and fades it upward once as it enters the viewport. Current-viewport content and keyboard-focused content remain visible, and final values stay in rendered Motion styles. Story paragraphs reveal independently; entourage rows use bounded stagger delays. Reduced motion shows the content directly. OpeningMedia explicitly retains its previous lift-only behavior. EnvelopeIntro, EnvelopeArtwork, the cover layout, and the opening handoff are unchanged.

AmbientArtwork gives the existing countdown, program, entourage, venue, and sharing flowers a restrained 5px float, small rotation, and two occasional gold twinkles. Photo breaks add a 20-second alternating zoom capped at 1.025 while keeping existing focal points and desktop scroll parallax. Ambient motion and photo zooms pause offscreen and when the tab is hidden, and are removed under prefers-reduced-motion. Their scoped CSS uses individual transform properties to avoid overriding existing artwork positioning. The timeline retains its established curve, rows, and moving marker, adding a faint guide and a scroll-drawn foreground path.

Validation: scoped ESLint and isolated production build/type checks passed. Browser observations showed the story transition from waiting through 0.822 opacity to 1; staggered sponsor rows had different opacities and 45ms-spaced delays. Timeline progress increased from a partial path to a complete normalized length of 1. Visible photo scale changed while other photo animations were paused. Decorative artwork ran in view and paused after leaving it. Painted checks at 320px, 390px, 768px, and 1920px confirmed readable content and no horizontal overflow. Navigation to RSVP revealed both panels, no waiting reveal remained in the observed viewport, and browser warning/error logs were empty. The envelope and video introduction were checked visually. Physical iOS Safari and actual reduced-motion emulation were not run; the reduced-motion code paths and scoped CSS are present. No private environment files or backend services were accessed.

## Video section background restored with a real couple photo

The earlier duplicate cleanup removed the repeated RSVP sample from behind OpeningMedia, leaving a plain chocolate background. The section now has a distinct real Ben and AJ studio frame, AB_PRENUP-21, behind its existing AB_PRENUP-12 foreground poster. The dark overlay is 60% to keep the background visible while retaining readable content. The envelope screen, opening handoff, foreground frame, petals, and lift animation are unchanged.

Static quality-85 WebP sources include a 2400x1600 desktop image (164,148 bytes) and a 960x1600 phone crop (81,950 bytes). Crop coordinates and measurements are in assets/photos/section-backgrounds/optimization.json. Native picture art direction and aspect-ratio-aware sizes select one appropriate source. The original 8,335,433-byte photograph remains untouched; this frame is not used elsewhere in the invitation.

Validation: scoped ESLint, isolated production build/type checks, and the asset audit passed with no unused images, exact duplicates, or missing image imports. Painted 390x844 and 1920x960 checks confirmed a visible, loaded background and no horizontal overflow. Observed requests used the phone source at 640px and desktop source at 1920px, both quality 85. Browser error logs were empty and preview tabs were refreshed. No private environment files or backend services were accessed.

## Missing reference hover, cursor, and falling-leaf effects added

The first reference pass included scroll reveals and section-local ambient motion but omitted the reference's pointer trail and page-wide falling particles. Those omissions are now addressed. Rechecked the reference's photo zoom/light sweep, warming entourage names, cursor sparkles/click bursts, and drifting petals in the browser.

ScrollAtmosphere renders only after the existing envelope handoff. Eighteen rose, gold, and ivory leaves drift across desktop scrolling content; phones render ten. Pointer movement on a fine-pointer device emits a throttled gold sparkle trail, and clicks create a seven-spark burst. Sparks remove themselves after their 850ms CSS animation and are capped at 48 elements. The overlay is decorative, hidden from assistive technology, and pointer-events none. Leaf motion pauses when the page is hidden; pointer listeners and particles are cleaned up. Reduced-motion preferences suppress the entire overlay. No reference artwork or new dependency was added.

Hovering strip photos now zooms the image to 1.08, warms its frame to gold, and sweeps light across it. The existing quarter-speed strip hover behavior remains. Story prints and the RSVP portrait receive the same hover zoom; entourage names warm to gold, RSVP buttons lift/glow, and FAQ icons glow. Hover effects require a fine pointer and are excluded under reduced motion. The opening envelope remains unchanged.

Validation: scoped ESLint and isolated production build/type checks passed. Browser checks found no atmosphere on the envelope screen, then 18 moving leaves after opening. A pointer move/click produced eight spark elements, which subsequently returned to zero. Photo hover reached matrix scale 1.08, its border changed to rgb(177,158,112), and the light-sweep animation ran while the strip remained running. Navigation and FAQ expansion worked through the noninteractive overlay. The 390px phone layout showed ten visible leaves with no horizontal overflow. Painted views confirmed drifting leaves on both dark and light content, and warning/error logs were empty. Preview tabs were refreshed. Physical touch-device and reduced-motion emulation were not run; those branches are guarded in code and scoped CSS. No private environment files or backend services were accessed.

## Tahanan wedding background music

Added the supplied Tahanan (Wedding version) by El Manu & Jessy Kang as public/ben-and-aj/music/tahanan-wedding-7aea2ab1.mp3. The filename uses the source content hash; the original and invitation copy have matching SHA-256 hashes and measure 4,420,646 bytes. The source remains untouched. Track details are in data/wedding.ts.

BackgroundMusic adapts the established Mario and Inah playback pattern within this client's folder. The audio element mounts with preload none, stays paused on the cover, and starts directly from the existing Open button's user gesture. It loops at 40% volume. A themed fixed play/pause button appears after opening, supports keyboard interaction and screen-reader status, and offers retry after a playback/loading failure. Repeated start attempts are guarded, and unmounting pauses playback. The cover layout and opening animation are unchanged.

Validation: scoped ESLint and isolated production build/type checks passed. Browser checks confirmed paused audio before Open, actual playing state afterward, a decoded duration of approximately 291.5 seconds, advancing playback time, and no media error. Pause held playback and resume advanced from the existing position; Space activated keyboard pause. Exactly one audio element was present and loop was enabled. The control was checked at 390px phone and 1440px desktop with no horizontal overflow or browser errors. Preview tabs were refreshed. Native loop configuration was verified without waiting through a full track. No private environment files or backend services were accessed.

## R2 prenup photo migration

The eight uploaded photo folders now load from https://assets.moderninvites.com/ben-and-aj/images/. All 88 public sources were downloaded and verified against their local SHA-256 hashes before removing the local copies. The migration removes 34,867,290 image bytes (about 34.9 MB) and associated preparation reports from the invitation asset directory. The four story/proposal photos remain local at the user's request; artwork, venue illustrations, monograms, fonts, and music also remain local.

data/r2-photos.ts records the uploaded dimensions and returns the established StaticImageData-shaped photo metadata. Existing photo order, alt text, focal points, mobile art direction, responsive sizes, lazy loading, and slideshow behavior are retained. next.config.ts permits only this client's image prefix on the existing asset domain. Next Image optimization, permitted qualities, and the shared 31-day image cache remain unchanged. Earlier sections above describe the original local preparation; those migrated sources and reports are now recoverable in ignored tmp/ben-aj/r2-migration-recovery-20261204 alongside the verification report and manifests. Downloaded originals remain untouched.

Validation: scoped ESLint and an isolated production build, type check, and static generation passed. The remaining local asset audit found 35 images with no unused files, exact duplicates, or missing references. Painted 390px phone and 1920px desktop views confirmed remote image loading through Next Image. Opening backgrounds selected the mobile 640px and desktop 1920px sources; the hero, galleries, moving strip, after-FAQ slideshow, venue background, and RSVP photo loaded successfully. The story photos still used local hashed URLs. The final gallery opened photograph 10 of 26, End reached 26, and Escape closed it. Additional 320px and 768px checks found no horizontal overflow. Browser warning/error logs were empty, and the preview tabs were refreshed. The envelope screen and opening animation are unchanged. No private environment files or backend services were accessed.

## Scroll movement for flowers and decorative artwork

ArtworkScroll adds section-relative vertical drift, a small horizontal shift, and gentle rotation to decorative layers using the existing Motion library. Positioning frames stay fixed in layout while their inner artwork moves, so existing corner rotations and the separate ambient float animation do not compete for transforms. Desktop drift is bounded to 36px in either direction and smaller screens to 22px; movement reverses with scrolling and opposite corners use opposing directions. Reduced-motion preferences and the invitation's inactive state keep these layers still.

Sixteen decorative layers across twelve sections now respond to scrolling: countdown lilies, story florals, program and entourage flowers, venue flowers, dress-code corners, sharing florals, gift petals, details and FAQ flowers, the memory-gallery corner, and RSVP artwork. The envelope and video introduction retain their previous behavior. Decorations remain hidden from assistive technology and ignore pointer input. No new assets or dependencies were added.

Validation: scoped ESLint and isolated production build/type/static-generation checks passed. On the 390px phone view, scrolling changed the dress-code flowers in opposite directions; scrolling back restored their exact recorded transforms. Desktop program florals moved from approximately 14px to 36px vertical translation. Painted phone and desktop views retained readable text and controls, gift artwork contained exactly two petal images, FAQ expansion and section navigation worked, and browser warning/error logs were empty. Checks at 320px, 390px, 768px, and 1440px found no horizontal overflow. No decorative scroll layers were present on the envelope screen. Reduced-motion guards were reviewed in code; OS-level reduced-motion emulation and physical Safari testing were not run. Preview tabs were refreshed. No private environment files or backend services were accessed.
