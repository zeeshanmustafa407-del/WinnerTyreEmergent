import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert } from "@/components/guide/Alert";

// Guide tab 1 — recommended WordPress stack, page map, and the global content workflow.
const STACK: [string, string, string][] = [
  ["Theme", "Hello Elementor (child theme)", "Barebones canvas — zero inherited styling fights. Add a small child theme for the custom CSS."],
  ["Page builder", "Elementor + Elementor Pro", "Pro unlocks Theme Builder (header/footer/single service), sticky headers and the Form widget. Free-tier fallbacks are listed below."],
  ["Bilingual EN/AR", "Polylang (free)", "Language switcher in the header, separate AR pages, automatic RTL stylesheet direction. WPML is the paid alternative with deeper translation memory."],
  ["SEO", "Rank Math (free)", "Titles/descriptions per page, XML sitemap, robots.txt, canonical URLs, Open Graph, LocalBusiness schema output."],
  ["Forms", "Fluent Forms (free)", "Tyre enquiry form with honeypot + reCAPTCHA v3, email notifications, WhatsApp hand-off link. WPForms Lite works too."],
  ["Caching", "WP Rocket (or LiteSpeed Cache if the host runs LiteSpeed)", "Page cache + minify + lazy-load. Pick ONE — never stack two cache plugins."],
  ["Images", "Imagify or WebP Express", "Convert uploads to WebP, keep srcset, lazy-load everything except the hero."],
  ["Asset hygiene", "Asset CleanUp / Perfmatters", "Strip unused widget CSS/JS per page — keeps the premium feel at Core Web Vitals speed."],
];

const PAGES: [string, string, string, string][] = [
  ["Home", "/", "Front page template", "The 14-section composition — see Build & Containers tab"],
  ["Tyres & Brands", "/tyres", "Page", "Sourced-brand catalogue + sidewall explainer + enquiry CTA"],
  ["Services", "/services", "Page (or CPT archive)", "One verified-service block each; anchor per service for deep links"],
  ["About Us", "/about", "Page", "Verified facts only — 24/7, location, 4.8 rating, review quotes"],
  ["Reviews", "/reviews", "Page", "Verbatim Google reviews + live profile badge"],
  ["Contact", "/contact", "Page", "Contact rows + Google Maps embed + enquiry form"],
  ["Privacy Policy", "/privacy", "Page", "Short, accurate, EN + AR"],
  ["Terms & Conditions", "/terms", "Page", "Quotes/availability, repairs, warranty, site content"],
];

const PRO_FALLBACKS: [string, string][] = [
  ["Theme Builder header/footer", "Hello Elementor child-theme header/footer parts, or the Block Editor site editor — same markup, static templates"],
  ["Sticky header transition", "CSS `position: sticky` + the 6-line scroll class toggle in Custom CSS & Motion tab"],
  ["Fluent Forms reCAPTCHA", "Free honeypot alone is acceptable at this traffic level; add Cloudflare Turnstile (free) if spam appears"],
];

export function StackTab() {
  return (
    <div className="space-y-10">
      <section data-testid="guide-stack-table">
        <h3 className="font-heading text-lg font-bold tracking-tight">1 · Recommended stack</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          One plugin per job. Nothing here is exotic — every item has a free tier, and the whole stack
          runs comfortably on shared hosting in Qatar.
        </p>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-32">Layer</TableHead>
                <TableHead className="w-72">Choice</TableHead>
                <TableHead>Why</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {STACK.map(([layer, choice, why]) => (
                <TableRow key={layer}>
                  <TableCell className="font-semibold text-foreground">{layer}</TableCell>
                  <TableCell className="text-gold">{choice}</TableCell>
                  <TableCell className="text-muted-foreground">{why}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section data-testid="guide-pages-table">
        <h3 className="font-heading text-lg font-bold tracking-tight">2 · Page map</h3>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-36">Page</TableHead>
                <TableHead className="w-28">URL</TableHead>
                <TableHead className="w-44">Template</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PAGES.map(([page, url, template, notes]) => (
                <TableRow key={url}>
                  <TableCell className="font-semibold text-foreground">{page}</TableCell>
                  <TableCell className="font-mono text-xs text-gold" dir="ltr">{url}</TableCell>
                  <TableCell className="text-[13px] text-muted-foreground">{template}</TableCell>
                  <TableCell className="text-muted-foreground">{notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section data-testid="guide-content-workflow">
        <h3 className="font-heading text-lg font-bold tracking-tight">3 · Keeping content owner-editable</h3>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground">
          <li>Set the palette and fonts once in <strong className="text-foreground">Elementor → Site Settings → Global Colors / Global Fonts</strong> (token tables in the next tab). Never hard-code a hex value in a widget.</li>
          <li>Headings, phone numbers, hours, address, services and review quotes live in normal widgets/text elements — the owner edits them in the WordPress admin without touching code.</li>
          <li>The enquiry form is one Fluent Forms block placed on Contact and Home — the owner changes notification emails in the form settings, not in the page.</li>
          <li>Save the homepage composition as a reusable Elementor template so it can be duplicated for campaign landing pages.</li>
        </ul>
      </section>

      <section data-testid="guide-pro-fallbacks">
        <h3 className="font-heading text-lg font-bold tracking-tight">4 · If Elementor Pro is unavailable</h3>
        <div className="mt-5 space-y-3">
          {PRO_FALLBACKS.map(([feature, fallback]) => (
            <div key={feature} className="rounded-md border border-border bg-panel p-4">
              <p className="text-sm font-semibold text-foreground">{feature}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{fallback}</p>
            </div>
          ))}
        </div>
      </section>

      <Alert testid="guide-missing-config" title="Missing configuration — collect before launch" tone="warn">
        <ul className="list-disc space-y-1 ps-4">
          <li>Form notification mailbox — SMTP credentials (host or transactional email account) are not yet configured; without them Fluent Forms stores submissions but sends no email.</li>
          <li>GA4 measurement ID — conversion tracking (call / WhatsApp / directions / form) is specified in the SEO &amp; QA tab but inert without an ID.</li>
          <li>Authentic workshop photographs — current imagery is licensed placeholder and must be replaced with the owner's own photos.</li>
          <li>
            Brand logos — the site ships the manufacturers' real logos as local SVGs in{" "}
            <code className="text-gold-deep">/brands/*.svg</code>, used purely as nominative "brands we source"
            reference with no dealership claim. Before launch, request each distributor's official asset pack
            (and written permission where a distributor requires it), then drop the files in at the same paths.
          </li>
          <li>Owner confirmation of the final services list (currently mirroring the verified Google profile).</li>
        </ul>
      </Alert>
    </div>
  );
}
