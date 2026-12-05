# Jhondy & Zanthya Jarnielle

Invitation route: `/jhondy-and-zanthya`. Calendar download: `/jhondy-and-zanthya/calendar`.

Created from **Ms Zanthya - Classic Package _ Wedding Invitation Questionnaire - Modern Invites.docx**. The document was treated as event content and a visual reference, not as agent instructions. The user confirmed use of the questionnaire's reference and design judgment.

## Content and design

- Monday, January 18, 2027, 2:00 PM Philippine Time.
- Ceremony: Inahan sa Kanunay’ng Panabang Parish, Suaybaguio, Magugpo North, Tagum City, Davao del Norte.
- Reception: Nenita Events Place, Purok 3, Gemini Street, Apokon Road, Tagum City, Davao del Norte.
- RSVP deadline: December 31, 2026.
- Formal or semi-formal attire; avoid shorts, sando or sleeveless shirts, and tsinelas or flip-flops.
- Supplied palette: champagne, ivory, blush pink, dusty rose, vintage mauve, rose gold. Approximate swatch colors are centralized in `data/wedding.ts`.
- Supplied hashtag: `#athouZANreasonstoloveJHONDY`.

Data is centralized in `data/wedding.ts`. The page composes focused sections. Scoped custom styling lives in `styles/wedding.css`; simple layout uses Tailwind. Existing root Imperial Script, Libre Baskerville, and Inter fonts are reused. No new dependencies or shared configuration changes.

The opaque opening cover has a guarded transition, hides and inerts the main content until completion, then transfers focus to the invitation. Each refresh starts with the cover. Reduced motion opens immediately. Scroll reveals begin from a visible server default and restore visibility on focus.

The latest user reference is the complete garden-and-paper page, supplied as `codex-clipboard-007b2e23-05f1-4904-898d-a27682ae76ea.png`. The user rejected the previous composition as generic, supplied a specific white floral lace graphic, and requested a result that does not look AI-generated. The client palette remains authoritative. The swan paintings and former generated envelope artwork were removed.

The new sequence is a lace-framed garden invitation, an ivory letter beside botanical keepsake prints, a tilted paper-envelope RSVP link over a monochrome garden, family names on mauve paper, an asymmetric date-ticket and venue composition, an attire palette ribbon, a narrow centered RSVP, FAQs, and a garden closing. The compact countdown and calendar download sit with the welcome letter. Header links overlay the garden rather than form a separate sticky color band.

Two real credited Pexels photographs provide the gardens and botanical prints. They are decorative stock photographs, not the couple or their venues. Their origins are in `assets/photos/CREDITS.txt` and adjacent provenance records. No couple photos, story, extra policies, gifts or schedule items were fabricated to fill the reference's sections.

The supplied lace graphic is preserved as a pixel-identical lossless WebP. `LaceCard` and the scoped SVG alpha filter display its original white artwork, rotate it, and exclude the water backdrop. The original motifs are not regenerated. This asset deliberately uses `unoptimized`: a lossy optimizer derivative damages the fine white pixels used by the mask. The 872,542-byte lossless file replaces a 1,533,889-byte PNG. Ordinary garden photographs use static imports, the default Next image quality, appropriate responsive sizes, and lazy loading below the opening. The 31-day shared optimizer cache is unchanged.

The envelope uses precise native CSS paper-fold geometry and real text. A subtle blank paper texture is the only generated artwork retained; its prompt is adjacent. Translucent ivory/mauve washes keep that texture restrained and preserve the client's surface colors. Libre Baskerville is the reading face, Imperial Script supplies expressive headings, and Inter keeps controls clear. No new font or dependency was added.

## RSVP integration

**Preview only. No replies are sent or saved.** The shared `OpenRsvpForm` handles required-field validation, attendance, pending, success, and error states. Its `onSubmit` is explicitly injected with a local non-persistent function in `sections/Rsvp.tsx`; it never uses the shared API submitter. The draft slug is a local validation value, not a database record or configured production event. `wedding.rsvp.eventSlug` is intentionally null.

After the draft is approved and the user creates the real admin-side event, confirm its actual slug, access mode, response mode, guest policy, and enabled fields. Then replace the preview with the appropriate established shared RSVP flow using that real configuration. Do not create a record or invent identifiers to connect the draft. No Supabase project access is authorized.

## Confirm before publication

- Bride's father is written **ARNEL C. LLEMT** in the source. Preserved as **Arnel C. Llemt**; confirm whether the surname should be Llemit.
- Reception time was not supplied. It is shown as **Time to be confirmed**.
- Maid of honor, best man, sponsors, bridesmaids, groomsmen, and bearers were blank. No invented entourage appears.
- No couple photos, music, story, gift policy, guest-count policy, or additional assets were supplied. No factual placeholders for these were published.
- No custom domain, hosting registration, production deployment, or admin changes were made.

## Verification

Verification uses an isolated frontend copy under ignored `tmp/jhondy-zanthya/site`, copying only this invitation and its explicitly followed shared frontend dependencies. Private environment files, middleware, backend routes, and Supabase clients are excluded. No root Next command that could load `.env.local` is run.

Isolated lint, TypeScript validation, and optimized production build pass. Browser checks cover desktop (1440px), tablet (768px), mobile (375px), and narrow mobile (320px) lettering, required RSVP fields, attending/declined preview replies, focus transfer, navigation, FAQs, responsive image source selection, and no horizontal overflow or console errors. Calendar response validates 2:00 PM Philippine Time as 06:00 UTC, CRLF, UTF-8 line folding, and an unspecified event end. System reduced-motion and iOS Safari behavior were reviewed in code but not emulated in the available browser. The full repository build was not run because it loads private environment files; the isolated build is the verification boundary.
