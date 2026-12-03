# HekayaHaus — website

**Beyond seen. Into felt.** Site for HekayaHaus FZC-LLC (Dubai), built on the "Haus Obscura" brand map: a dark tower
on the Dubai skyline built as a camera. The homepage opens on the skyline in Three.js and descends floor by floor; every
image arrives upside down and turns upright. Vite + React 19 + TypeScript, Lenis, three.js / React Three Fiber.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, build, prerender per-route <head> tags + sitemap.xml
npm run preview  # serve the production build
npm run media    # regenerate responsive WebP from media-source/ (needs Python + Pillow)
```

## Structure
- `src/data/` — all business content (verified, from `PAGES_AND_CONTENT.md` etc.): `site.ts`, `services.ts`
  (3 pillars + 6 legacy service pages), `work.ts` (portfolio), `videos.ts` (external video sources), `seo.ts`.
- `src/components/home/` — the tower film (`TowerHero`), the tower in section, and every floor (`Floors.tsx`, `WorkGallery`);
  `layout/` — header, mobile nav, footer (basement), Elevator, PageHero; `three/` — `TowerScene` + `InteractiveCanvas`;
  `ui/` — Room / RoomFrame (the flip), Img, Reveal, Buttons, FAQ, VideoPlayer.
- `src/styles/` — `tokens.css` (brand), `base.css`, `layout.css`, `components.css`, `home.css`, `pages.css`.
- `media-source/` — original images (not deployed); `public/media/` — generated WebP, logos, brand marks.
- `src/pages/` — code-split routes. Legacy URLs (`/media-production-dubai`, `/contact-us`, `/blogs`, …) are preserved.
- `api/contact.ts` — Vercel serverless endpoint for the inquiry form.

## Video (important)
Videos are **never** stored in this repo. They stream at full quality from an external host (YouTube today).
Add or swap sources in `src/data/videos.ts` (YouTube, Vimeo or any embeddable player URL). Only small poster images live locally.

## Contact form — one setup step
Set **one** of these in Vercel → Project → Settings → Environment Variables:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Email delivery via Resend. Optional `CONTACT_FROM_EMAIL` (verified sender), `CONTACT_TO_EMAIL` (default `info@hekayahaus.com`). |
| `CONTACT_WEBHOOK_URL` | POST each inquiry as JSON to Zapier / Make / n8n / a CRM. |

The careers form posts to `api/apply.ts` (CV + portfolio attachments, ≤3.5 MB total) → `RESEND_API_KEY` (to
`CAREERS_TO_EMAIL`, default hr@hekayahaus.com) or `CONTACT_WEBHOOK_URL` (JSON incl. base64 attachments).

Until one is set, the form validates, then tells the visitor it couldn't send and offers a one-click pre-filled email
to info@hekayahaus.com — it never fakes a success. Spam protection: honeypot, minimum fill time, per-IP rate limit.

## Performance & 3D
WebGL scenes load lazily after first paint, only on capable devices (quality tiers: high / balanced / low via
`src/lib/quality.ts`), render on demand, pause off-screen, cap DPR, dispose resources and fall back to the
static CSS composition on context loss, reduced motion or Save-Data. All content works without WebGL or JavaScript animation.
