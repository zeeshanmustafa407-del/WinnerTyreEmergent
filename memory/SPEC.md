# SPEC — Winner Tyre Trading (Doha, Qatar) — Design Deliverable

## What this app is
A **WordPress-focused design deliverable** (user's explicit choice): this React app is the
interactive design presentation of a premium tyre-shop website PLUS a complete
WordPress/Elementor implementation blueprint at `/wp-guide` (EN-only, developer handoff).
It is NOT the production site — production is rebuilt in WordPress per the guide.

## Verified business facts (source: Google Business Profile share.google/m4PVVpn9qT9WdhmrT)
- **Winner Tyre Trading** (وينر تاير تريدينج) — tire repair shop, 26 Al Kassarat St, Doha
  (Ain Khaled, Al Rayyan). Coordinates 25.190888, 51.435371.
- Phone/WhatsApp: **+974 5514 8736** (WhatsApp confirmed with user). Email: manager@winnertyre.com.
- Hours: **24/7**. Rating: **4.8 ★ from 19 Google reviews** (7 genuine reviews quoted verbatim
  in app + seed data; no reviewer names — Google data did not expose them).
- Services are limited to what the profile/reviews verify: tyre replacement/fitting, puncture
  repair, rotation & balancing, oil change, brake pads, parts & accessories, 24-hour service.
  Wheel alignment / TPMS / roadside rescue are NOT claimed (unverified).
- Brands: "Brands we source" wording (no authorised-dealer claims): Michelin, Bridgestone,
  Pirelli, Continental, Hankook, Toyo, Falken, BFGoodrich. These eight were chosen because
  each has a REAL logo asset stored locally at frontend/public/brands/<name>.svg (sourced from
  Wikimedia Commons). Logos render grey at rest, full brand colour on hover (.brand-logo).
  Nominative reference use only — no dealership claim anywhere on the site.

## Data model (Mongo `app` DB, seeded by `backend/seed.py` — idempotent)
- `services`, `brands`, `reviews`, `faqs`, `business` (doc key=main) — bilingual fields
  (`*_en`/`*_ar`), served by `GET /api/content` with seed-data fallback.
- `enquiries` — `POST /api/enquiries` (honeypot field `website`: filled → 201, nothing stored;
  phone min 7 digits; 422 on blank/short fields), `GET /api/enquiries` (demo/owner listing —
  protect or remove before production). 2 demo enquiries seeded only if collection empty.
- Indexes in `backend/lib/db.py` INDEXES (enquiries id unique + created_at, services slug
  unique, brands name unique, business key unique).

## Frontend
- WHITE & GOLD theme taken from the client's official logo (public/winner-logo-full.png):
  white #FFFFFF page, warm panels #FAF8F3 / #F4F1E7, crown gold #C29E2F (fills),
  gold-deep #7A5F15 (gold TEXT on white — AA 6.0:1), gold-soft #E8CE74 (hover),
  ink #0B0B0C (text + the single dark "Why choose us" band + announcement strip).
  Hero is a light asymmetric split (type left, photo in a gold frame right). Manrope (headings) +
  Plus Jakarta Sans (body) via @fontsource-variable; Arabic uses system fallbacks (production
  font: IBM Plex Sans Arabic — see guide).
- Full **EN/AR bilingual with RTL**: `src/lib/i18n.tsx` dictionary + `LanguageProvider`
  (persists to localStorage, sets `<html lang dir>`); toggle in navbar.
- Routes: `/` (14-section homepage), `/tyres`, `/services` (#slug deep links), `/about`,
  `/reviews`, `/contact` (?service=slug prefills enquiry notes), `/privacy`, `/terms`,
  `/wp-guide` (5 tabs: stack, tokens, builder, CSS/motion, SEO/forms/QA).
- Enquiry flow works end-to-end against the backend; success panel offers WhatsApp hand-off.
- Content never gates on fetch: `useSiteContent()` falls back to `lib/fallbackContent.ts`
  (offline twin of the seed) so static-CDN preview renders all sections.

## Known missing configuration (documented in /wp-guide "missing configuration" alert)
SMTP for form notifications, GA4 measurement ID, authentic workshop photos (placeholders used,
clearly labelled), official brand logo assets, owner confirmation of final services list.

## Credentials
None — no auth in this app. No accounts to seed.
