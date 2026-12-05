---
version: 1
slug: app-photo-sharing-demo
primary_target: app/photo-sharing-demo/page.tsx
related_targets: [app/photo-sharing-demo/components, app/photo-sharing-demo/styles]
---

# Client-facing photo-sharing demo

Operate mode. A pushable, public, standalone preview of ₱600 upload + simple gallery and ₱700 named-album sharing. No real uploads, database or cloud storage. Preserve the previously approved screenshot direction. Keep all demo implementation, content and assets inside its route folder. Do not modify client invitations or portal behavior.

## Direction contract

THESIS: Let a client try the complete guest sharing flow safely in one browser before real-event integration.

OWN-WORLD: Both packages use the Modern Invites purple theme, as requested: shared brand-700 purple for actions, selection and headings; lavender brand-100/200 washes on marketing-paper; marketing ink and muted text. Existing Playfair and Inter, white panels, soft shadows, thin borders, compact photo tiles and minimum 44px controls stay intact. Theme changes are scoped to this demo and reuse the established Tailwind brand tokens.

STORY: A visible demo notice establishes sample content. Open either package by its direct URL, try a sample photo or local file, simulate adding it, browse and download individual photos/videos, and create/filter albums. Downloads save sample source images or browser-local files through native links; they do not upload or persist media. Each gallery tile has a visible purple Download action with at least a 44px target beneath its media. Refresh clears local changes. Do not display a package switcher, pricing, or QR/link sharing tools on the demo page.

FIRST VIEWPORT: A centered 732px workspace with a short demo notice, fictional couple/date, collection counters and segmented tabs. The Upload panel contains guest name, optional album picker, native drop input, a sample-photo shortcut and a clearly labeled local simulation action. Reset demo follows the task.

FORM: A narrow functional adaptation of the user-approved reference design. No new concept seed, imagery generation, global styling or backend integration.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
