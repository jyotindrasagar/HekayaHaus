# HekayaHaus website — project rules

## Video & heavy media (hard rule)
- **Never** download, transcode, compress or commit video files (mp4, mov, webm, etc.) into this repo or `public/`.
- Videos are the agency's core product and are streamed at original quality from an external host/player
  (currently YouTube; Vimeo / Mux / Cloudflare Stream are drop-in via `src/data/videos.ts`).
- Only lightweight **poster images / thumbnails** for videos live locally (`public/media/img`).
- The player loads only after the visitor presses play (no autoplay with sound, no preloading).

## Locked design system — "Haus Obscura" (brand map: Concept, brand & Instagram)
- Concept: HekayaHaus is a dark tower on the Dubai skyline built as a camera. Each floor is a dark room with one
  aperture; the city lands on the back wall upside down (seen) and the team turns it upright (felt). The site is that
  tower: the homepage opens on the skyline (Three.js, `src/components/three/TowerScene.tsx`) and descends floor by
  floor (`data-floor` on every section drives the Elevator); the footer is the basement.
- Develop (owner direction, replaces the 180° flip): projected images and words arrive out of focus and dim, then
  pull into focus — blur + opacity only, 1.1 s ease-in-out (`--ease-io`); reduced motion → 300 ms cross-fade.
  No rotation or 3D tilt anywhere. Use `<Room>` / `<RoomFrame>` from `src/components/ui/Room.tsx`.
- Light from the street side is soft falloff only (blurred radial gradients); never hard-edged beams or cones.
- Scene headings: `INT. HAUS — FLOOR NN — NAME` (IBM Plex Mono, uppercase). Datum: 2px Plaster rule at 82% of a frame.
- Colours (see `src/styles/tokens.css`), no other hues: Ink `#0E1013`, Room `#17191D`, Slab `#2A2C31`,
  Plaster `#EAE5DA`, Sunlight `#E9C88F`, Stone `#5E5A52`, Stone light `#A39E93`.
- Sunlight is light only (apertures, beams, words projected on a wall). Never type on a light ground, never lines,
  logos or fills. No gold. Client logos render greyscale on Plaster plates.
- Fonts (self-hosted via `@fontsource`), no other families: Fraunces (narrator / headings), IBM Plex Mono Medium
  uppercase +8% tracking (architect labels), Inter (body, min 13px), Noto Naskh Arabic only for "حكاية" (About + end card).
- Wordmark: HEKAYA Fraunces 300 + HAUS 800, with the supplied H mark (`public/media/brand`).
- Never show doors, keys, lanterns, sand tones or calligraphy fills.
- Banned words in copy: elevate, unlock, seamless, world-class, next-level, cutting-edge, game-changer, passionate,
  journey, illusion, magic, "fastest growing", "not an agency".

## Content integrity
- Business facts come from `CONTEXT.md`, `PAGES_AND_CONTENT.md`, `CONTACT_AND_SOCIALS.md`, `ASSETS_AND_MEDIA.md`.
- Do not invent clients, metrics, testimonials, awards, articles, phone numbers or case-study results.
- Verified metrics: 180M+ views overall for clients, 200+ client/brand collaborations (owner-confirmed), 280% video
  engagement, 95% client satisfaction, 5K+ projects.
- Contact: info@hekayahaus.com · WhatsApp +971 55 248 9492 · careers hr@hekayahaus.com (owner-supplied).
- Structure (owner brief): three pillars Marketing / Performance / Growth (`src/data/services.ts`); nav = Portfolio,
  What We Do, About, Contact, Join the Haus (Careers, University Partnerships, Mentorship & Collaborations); Insights
  lives in the footer; no Industries section. Press items in `FEATURES` (`src/data/site.ts`) — add links only when confirmed.
- Case studies (`src/data/work.ts`): Brief/Challenge/Thinking/Execution/Outcome render only when real data is filled in.

## Images
- Source archive: `media-source/` (not deployed). Run `npm run media` (`scripts/optimize_media.py`) to regenerate
  responsive WebP in `public/media/img` + `public/media/logos` and `src/data/media.generated.ts`; it also deletes
  outputs that are no longer listed. Use the `<Img>` component, never raw large files. Remove an image from the
  script's list when nothing uses it.

## Stack
Vite + React 19 + TypeScript (`noUnusedLocals` on), react-router 7, Lenis, three + @react-three/fiber (lazy,
tiered, on-demand frames), native `position: sticky` + rAF for scroll sequences (no scroll-pinning library),
Vercel (analytics, speed insights, `api/contact.ts` serverless form endpoint). `npm run build` also prerenders
per-route `<head>` tags and regenerates `sitemap.xml`.

## Git
Work directly on `main` (owner's instruction); push to `origin main`. No feature branches.
