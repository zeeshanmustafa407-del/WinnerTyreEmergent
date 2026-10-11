import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Guide tab 3 — Theme Builder templates + the container-by-container homepage spec.
const TEMPLATES: [string, string, string][] = [
  ["Header", "Theme Builder → Header", "Announcement bar (gold, 36px) + nav row: logo 40px roundel, 6 links, gold Call CTA, Polylang switcher. Sticky: Pro `sticky top` + `.header-scrolled` class from the CSS tab. Mobile: hamburger opens Elementor's off-canvas menu."],
  ["Footer", "Theme Builder → Footer", "4 columns (brand+rating badge / quick links / services / contact+hours) on #121418, then a legal bar: © line + Privacy + Terms."],
  ["Single Service", "Theme Builder → Single (CPT 'service' if you want owner-editable service pages)", "Dynamic title + verified description + image + two CTAs (call, WhatsApp). Only create individual service pages if the owner confirms each service."],
  ["404", "Theme Builder → 404", "Graphite band, gold headline 'Lost the road?', CTA back home + call button."],
];

const SECTIONS: [string, string, string][] = [
  ["1 · Announcement strip", "Full-width row — gold #DAA520, ink text", "Height 36px; 'Open 24 hours · 7 days a week' + tel: link right; content 12px semibold"],
  ["2 · Navigation", "Flex row, 64px, space-between", "Logo (40px circle) + wordmark; links gap 28px 13px Manrope; gold CTA 36px; glass on scroll (CSS tab)"],
  ["3 · Hero", "Full-width, min-height 86svh", "BG image (eager, 2000px) + left scrim gradient rgba(11,12,14,.95→.5); inner column max 600px, left-aligned; badge row → H1 (line 2 gold) → sub → 2 CTAs; proof strip bordered top"],
  ["4 · Trust & brands", "Panel bg #121418; heading row split", "Rating badge right (gold pill); marquee band border-y; 8 brand chips grid-cols-4 gap 12; disclaimer row with icon"],
  ["5 · Services", "12-col grid, gap 16", "Feature card span-7 × 2 rows; 2 cards span-5; 3 cards span-4; wide 24/7 banner (gold-tint gradient) closes the section; verified-services note under"],
  ["6 · Tyre enquiry", "2-col 50/50, gap 48", "Left: heading + sidewall SVG explainer + privacy line. Right: form card #121418 — 3 size selects row, vehicle+brand row, name+phone row, notes, hidden honeypot 'Website' field, gold submit; success panel swaps in-place"],
  ["7 · Why choose us", "Light band #F8FAFC, 2-col", "Left: heading + giant 4.8 numeral in #E5E7EB; right: 4 numbered rows, border-top dividers, numerals #8A6D1C"],
  ["8 · Workshop gallery", "4-col grid, gap 16", "Even columns pushed down 40px (offset rhythm); caption overlay on each; placeholder-imagery note under; call link in heading row"],
  ["9 · How it works", "4-col, connector line behind number discs", "40px gold-bordered discs, staggered 90ms reveals; mobile stacks vertical"],
  ["10 · Reviews", "Split 320px + 1fr", "Left: rating card (64px numeral, stars, count, GBP link). Right: 2-col review cards, offset second column 32px, verbatim quotes + Google · date"],
  ["11 · Location", "2-col, gap 40", "Left: 5 contact rows (icon chip 40px) + Directions (gold) + Call buttons. Right: Google Maps iframe, min-h 320px, lazy-loaded"],
  ["12 · FAQ", "Split 320px + 1fr", "Accordion rows border-b; question 15–16px Manrope; chevron rotates 180°; panel is a smooth grid-rows transition"],
  ["13 · Final CTA", "Full-width gold band, ink text", "H2 40px left; 3 buttons right: ink solid (call) + 2 outlined (WhatsApp, Directions)"],
  ["14 · Footer", "4-col grid on #121418", "Brand + rating badge / quick links / service links / contact + hours; legal bar 40px with Privacy · Terms links"],
];

export function BuilderTab() {
  return (
    <div className="space-y-10">
      <section data-testid="guide-templates">
        <h3 className="font-heading text-lg font-bold tracking-tight">1 · Theme Builder templates</h3>
        <div className="mt-5 space-y-3">
          {TEMPLATES.map(([name, where, spec]) => (
            <div key={name} className="rounded-md border border-zinc-800 bg-panel p-4">
              <p className="text-sm font-bold text-foreground">
                {name} <span className="ms-2 font-normal text-[12px] text-gold">{where}</span>
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{spec}</p>
            </div>
          ))}
        </div>
      </section>

      <section data-testid="guide-containers">
        <h3 className="font-heading text-lg font-bold tracking-tight">2 · Homepage — container by container</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Build top-to-bottom with Elementor Flexbox Containers. Every section uses ONE outer full-width container
          (padding 80/56) holding an inner 1200px container — no deeper nesting.
        </p>
        <div className="mt-5 overflow-x-auto rounded-md border border-zinc-800">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-44">Section</TableHead>
                <TableHead className="w-56">Layout</TableHead>
                <TableHead>Spec</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SECTIONS.map(([section, layout, spec]) => (
                <TableRow key={section}>
                  <TableCell className="font-semibold text-foreground">{section}</TableCell>
                  <TableCell className="text-gold">{layout}</TableCell>
                  <TableCell className="text-muted-foreground">{spec}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section data-testid="guide-breakpoints">
        <h3 className="font-heading text-lg font-bold tracking-tight">3 · Breakpoints &amp; mobile behaviour</h3>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">≤767px (mobile):</strong> every multi-column section stacks; nav collapses to off-canvas; hero min-height 88svh with H1 at 36–40px.</li>
          <li><strong className="text-foreground">Fixed action bar:</strong> 3-cell bottom bar (Call / WhatsApp / Directions) on mobile only — implement as a Theme Builder footer-adjacent container, height 56px, add 56px bottom padding to the footer.</li>
          <li><strong className="text-foreground">768–1024px:</strong> services grid drops to 2 columns, reviews to 2, workshop to 2.</li>
          <li><strong className="text-foreground">≥1440px:</strong> container stays 1200px — generous margins, no stretched full-bleed text.</li>
        </ul>
      </section>
    </div>
  );
}
