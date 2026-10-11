import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CodeBlock } from "./CodeBlock";
import { Alert } from "./Alert";

// Guide tab 5 — structured data, per-page meta, form wiring, conversion tracking, QA gate.
const SCHEMA_JSON = `{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Winner Tyre Trading",
  "alternateName": "\\u0648\\u064a\\u0646\\u0631 \\u062a\\u0627\\u064a\\u0631 \\u062a\\u0631\\u064a\\u062f\\u0646\\u062c",
  "url": "https://winnertyre.com",
  "telephone": "+97455148736",
  "email": "manager@winnertyre.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "26 Al Kassarat St",
    "addressLocality": "Doha",
    "addressRegion": "Al Rayyan",
    "addressCountry": "QA"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 25.190888, "longitude": 51.435371 },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "00:00", "closes": "23:59"
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.8", "reviewCount": "19" },
  "hasMap": "https://www.google.com/maps/search/?api=1&query=25.190888,51.435371"
}`;

const META: [string, string, string][] = [
  ["Home", "Tyre Shop Doha — 24/7 Tyres, Fitting & Balancing | Winner Tyre Trading", "Doha's 24-hour tyre shop on Al Kassarat St, Ain Khaled — genuine-brand tyres, fitting, balancing, puncture repair, oil change and brakes. Call +974 5514 8736."],
  ["Tyres & Brands", "Tyres in Doha, Qatar — Brands & Sizes | Winner Tyre Trading", "Michelin, Bridgestone, Pirelli, Continental and more — sourced to your size in Doha. Send your tyre size, get today's fitted price."],
  ["Services", "Car Tyre Replacement & Wheel Balancing in Doha | Winner Tyre Trading", "Tyre replacement, puncture repair, wheel balancing and rotation, oil change and brake pads — open 24 hours in Doha, Qatar."],
  ["About", "About Winner Tyre Trading — 24/7 Tyre Workshop in Doha", "A 24-hour tyre workshop on Al Kassarat Street, Doha — rated 4.8 on Google by drivers who come back for fair prices and honest work."],
  ["Reviews", "Customer Reviews — 4.8★ on Google | Winner Tyre Trading Doha", "Read genuine Google reviews of Winner Tyre Trading — quick work, fair prices, mechanics customers name in their five-star reviews."],
  ["Contact", "Contact & Directions — 24/7 Tyre Shop Doha | Winner Tyre Trading", "Call +974 5514 8736, WhatsApp us, or drive to 26 Al Kassarat St, Ain Khaled, Doha. Open 24 hours, 7 days a week."],
];

const WA_LINK = `https://wa.me/97455148736?text=Tyre%20enquiry%3A%20%5Bwidth%5D%2F%5Baspect%5D%20R%5Brim%5D%20%C2%B7%20Vehicle%3A%20%5Bvehicle%5D%20%C2%B7%20Brand%3A%20%5Bbrand%5D%20%C2%B7%20Name%3A%20%5Bname%5D%20%C2%B7%20Phone%3A%20%5Bphone%5D`;

const FORM_FIELDS: [string, string, string][] = [
  ["Width", "select — 155…325", "required"],
  ["Aspect ratio", "select — 25…80", "required"],
  ["Rim diameter", "select — 13…24", "required"],
  ["Vehicle make & model", "text", "optional"],
  ["Preferred brand", "select — brand list + 'No preference'", "optional"],
  ["Your name", "text", "required"],
  ["Mobile number", "tel", "required, min 7 digits"],
  ["Notes", "textarea", "optional"],
  ["Website (honeypot)", "text — visually hidden via CSS", "must stay empty; if filled → silently discard"],
];

const EVENTS: [string, string][] = [
  ["phone_click", "Any tel: link — header, hero, sticky bar, footer"],
  ["whatsapp_click", "Any wa.me link"],
  ["directions_click", "Any Google Maps directions link"],
  ["generate_lead", "Fluent Forms successful submission"],
];

const QA: string[] = [
  "All CTAs tested on a real phone: tel:, wa.me and Maps links open the right apps",
  "EN ⇄ AR switch flips every page and layout direction (dir=rtl), including forms and the map position",
  "Arabic copy reviewed by a native speaker — no machine-translation artifacts",
  "Every page: unique title + meta description, one H1, logical heading order",
  "LocalBusiness schema validates (Rich Results Test) with no warnings about rating data",
  "NAP (name/address/phone) identical on site, Google Business Profile and schema",
  "Sitemap submitted in Google Search Console; robots.txt allows pages, blocks nothing needed",
  "Canonical URLs set; no duplicate versions (trailing slash / http / www)",
  "Open Graph image renders in WhatsApp link previews (test in a group)",
  "Hero image: WebP ≤ 250KB, eager + fetchpriority=high; every other image lazy with width/height set",
  "Forms: honeypot active, error and success states visible in both languages, notification email received on test submit",
  "Spam dry-run: submit with the honeypot filled — nothing stored, no notification",
  "Lighthouse mobile ≥ 90 performance / ≥ 95 accessibility on Home and Contact (verify, don't assume)",
  "No horizontal overflow at 360 / 390 / 430 px widths",
  "Keyboard-only pass: nav, forms, accordion and footer all reachable with visible focus",
  "prefers-reduced-motion honoured: marquee, reveals and accordion snap without movement",
  "Contrast spot-check on muted text (#A1A1AA on #121418) and gold buttons (ink on #DAA520)",
  "44×44px minimum touch targets on mobile bars, forms and nav",
  "Placeholder photos replaced with the owner's authentic workshop images (or the section note kept)",
  "Console clean: zero errors on every page, both languages",
];

export function SeoFormsQaTab() {
  return (
    <div className="space-y-10">
      <section data-testid="guide-schema">
        <h3 className="font-heading text-lg font-bold tracking-tight">1 · LocalBusiness structured data</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Paste in Rank Math (or a small mu-plugin). Every value is verified against the Google Business Profile —
          nothing invented. If a claim isn't in the profile, it doesn't go in the schema.
        </p>
        <div className="mt-5">
          <CodeBlock label="LocalBusiness / AutoRepair JSON-LD" code={SCHEMA_JSON} testid="code-schema" />
        </div>
      </section>

      <section data-testid="guide-meta">
        <h3 className="font-heading text-lg font-bold tracking-tight">2 · Page titles &amp; descriptions (EN)</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Arabic pages get equivalent AR titles/descriptions set in Polylang. Targets: tyre shop in Doha, tyres in
          Doha Qatar, car tyre replacement Doha, wheel alignment/balancing Doha — used naturally, never stuffed.
        </p>
        <div className="mt-5 overflow-x-auto rounded-md border border-zinc-800">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-32">Page</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Meta description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {META.map(([page, title, desc]) => (
                <TableRow key={page}>
                  <TableCell className="font-semibold text-foreground">{page}</TableCell>
                  <TableCell className="text-[13px] text-gold">{title}</TableCell>
                  <TableCell className="text-[13px] text-muted-foreground">{desc}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section data-testid="guide-forms">
        <h3 className="font-heading text-lg font-bold tracking-tight">3 · The enquiry form (Fluent Forms)</h3>
        <div className="mt-5 overflow-x-auto rounded-md border border-zinc-800">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-48">Field</TableHead>
                <TableHead className="w-64">Input</TableHead>
                <TableHead>Validation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {FORM_FIELDS.map(([field, input, validation]) => (
                <TableRow key={field}>
                  <TableCell className="font-semibold text-foreground">{field}</TableCell>
                  <TableCell className="text-gold">{input}</TableCell>
                  <TableCell className="text-muted-foreground">{validation}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <CodeBlock label="WhatsApp hand-off (success message / button URL with field shortcodes)" code={WA_LINK} testid="code-wa-link" />
          <Alert testid="guide-smtp-flag" title="Email delivery — missing credential" tone="warn">
            Form notifications need SMTP: install an SMTP plugin (or FluentSMTP) with the shop's mailbox credentials
            and point notifications at <span dir="ltr">manager@winnertyre.com</span>. Without it, submissions are
            stored in Fluent Forms' entry manager but no email is sent — configure before launch.
          </Alert>
        </div>
      </section>

      <section data-testid="guide-events">
        <h3 className="font-heading text-lg font-bold tracking-tight">4 · Conversion tracking (GA4)</h3>
        <div className="mt-5 space-y-2">
          {EVENTS.map(([name, trigger]) => (
            <div key={name} className="flex flex-col gap-0.5 rounded-md border border-zinc-800 bg-panel p-4 sm:flex-row sm:items-center sm:gap-6">
              <code className="w-40 shrink-0 text-[13px] font-bold text-gold" dir="ltr">{name}</code>
              <span className="text-[13px] text-muted-foreground">{trigger}</span>
            </div>
          ))}
        </div>
        <Alert testid="guide-ga4-flag" title="GA4 measurement ID — missing credential" tone="warn">
          Tracking fires only once a GA4 property ID is set (Rank Math analytics or a GTM container). Until then the
          site works normally; the events above are pre-named so wiring takes minutes, not hours.
        </Alert>
      </section>

      <section data-testid="guide-qa">
        <h3 className="font-heading text-lg font-bold tracking-tight">5 · Production QA — 20-point gate</h3>
        <ol className="mt-5 grid gap-2 sm:grid-cols-2">
          {QA.map((item, i) => (
            <li key={i} data-testid={`qa-item-${i + 1}`} className="flex items-start gap-3 rounded-md border border-zinc-800 bg-panel p-3.5 text-[13px] leading-relaxed text-muted-foreground">
              <span className="font-heading text-xs font-extrabold text-gold" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
