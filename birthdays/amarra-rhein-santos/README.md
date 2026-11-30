# Amarra Rhein Santos — fifth birthday

Route: `/birthdays/amarra-rhein-santos`.

Client implementation lives here; the Next.js route only provides metadata and composes the invitation. Update `data/event.ts` for confirmed event details. Uses existing shared font resources, Framer Motion, and Lucide; no new dependencies.

The scrapbook hero follows the supplied birthday reference and uses the supplied transparent pink paper borders. Its heading and date use the user-provided Pagkaki WOFF2, scoped through `next/font/local` in `sections/Hero.tsx`. Assets stay in this client's `assets/` folder. The reference's sample time and address are replaced with the confirmed event details below.

Confirmed: December 06, 2026 (Sunday); lunch 1:00–2:00 PM, birthday celebration from 2:00 PM; Chito’s Resort and Swimming Pool, Sta. Cruz, Mexico; casual attire with no color restrictions. The countdown targets lunch at 1:00 PM Philippine time (`+08:00`), begins ticking after opening, and stops at zero. Program entries live in `data/event.ts`. The venue link is a Google Maps search, not a verified exact venue pin.

No RSVP service or admin record has been requested or created. No credentials or Supabase access are required for this invitation. Opening resets on refresh, supports reduced motion, and transfers keyboard focus into the invitation after the cover finishes.

