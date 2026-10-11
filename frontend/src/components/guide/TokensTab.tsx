import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert } from "./Alert";

// Guide tab 2 — the exact design tokens to enter into Elementor Site Settings.
const COLORS: [string, string, string][] = [
  ["Page background", "#FFFFFF", "Body background — pure white, the field the logo sits on"],
  ["Panel", "#FAF8F3", "Warm off-white — alternating section bands, inner-page heroes"],
  ["Panel 2", "#F4F1E7", "Footer, deeper band separation"],
  ["Brand gold", "#C29E2F", "From the logo crown. Solid fills: buttons, bars, rules — ink text on top (8.2:1)"],
  ["Gold soft (hover)", "#E8CE74", "Button hover state, large numerals"],
  ["Gold deep", "#7A5F15", "Gold TEXT on white — kickers, active nav, links (6.0:1 AA). Plain gold fails here"],
  ["Gold tint", "#FBF7EA", "Badges, gold-border callouts, 24/7 banner gradient"],
  ["Ink / text primary", "#0B0B0C", "Logo black — all headings and body copy"],
  ["Text muted", "#57575E", "Secondary text, captions (7.0:1 on white)"],
  ["Border", "rgba(11,11,12,0.10)", "All 1px card/section borders"],
  ["Ink band bg", "#0B0B0C", "The single dark section (Why Choose Us) + announcement strip"],
  ["On-ink text", "#FFFFFF", "Headings on the ink band; body at white/70"],
  ["Error", "#DC2626", "Form errors"],
  ["Success", "#22C55E", "Form success state"],
];

const TYPE: [string, string, string][] = [
  ["Display / Hero H1", "Manrope 800 — 56px / 1.1, tracking −0.02em", "Mobile 36–40px; second line in gold"],
  ["H2 — section heading", "Manrope 700 — 32px / 1.2", "Mobile 26px"],
  ["H3 — card titles", "Manrope 700 — 22px / 1.3", "Mobile 18px"],
  ["Body", "Plus Jakarta Sans 400 — 16px / 1.7", "Panel copy 14–15px"],
  ["Caption / kicker", "Plus Jakarta Sans 600 — 13px, uppercase, tracking +0.18em, gold", "Never below 12px"],
  ["Buttons / nav", "Manrope 700 — 13–14px", "Sentence case, no all-caps"],
];

const SPACING: [string, string][] = [
  ["Container width", "1200px max (Elementor default 1140 → set 1200)"],
  ["Section padding", "80px top/bottom desktop · 56px mobile"],
  ["Block gap", "40px between section internals · 16px inside card grids"],
  ["Radius", "8px cards/buttons — sharp, automotive; never pill cards"],
  ["Shadow", "0 12px 32px rgba(11,11,12,0.08) on hover-lifted cards only"],
  ["Touch targets", "min 44×44px on mobile (Apple HIG)"],
];

export function TokensTab() {
  return (
    <div className="space-y-10">
      <section data-testid="guide-colors">
        <h3 className="font-heading text-lg font-bold tracking-tight">1 · Global colours</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Enter under <strong className="text-foreground">Site Settings → Global Colors</strong>. Taken directly from the
          shop's own logo — crown gold #C29E2F, logo black, white field. One accent, restrained.
        </p>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-40">Token</TableHead>
                <TableHead className="w-28">Value</TableHead>
                <TableHead>Used for</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COLORS.map(([token, value, usage]) => (
                <TableRow key={token}>
                  <TableCell className="font-semibold text-foreground">{token}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-gold" dir="ltr">
                      <span className="h-4 w-4 rounded-sm border border-border" style={{ background: value.startsWith("#") ? value : "rgba(255,255,255,0.08)" }} aria-hidden />
                      {value}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{usage}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section data-testid="guide-typography">
        <h3 className="font-heading text-lg font-bold tracking-tight">2 · Global typography</h3>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-48">Role</TableHead>
                <TableHead>Spec</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TYPE.map(([role, spec]) => (
                <TableRow key={role}>
                  <TableCell className="font-semibold text-foreground">{role}</TableCell>
                  <TableCell className="text-muted-foreground">{spec}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section data-testid="guide-spacing">
        <h3 className="font-heading text-lg font-bold tracking-tight">3 · Layout tokens</h3>
        <div className="mt-5 space-y-2">
          {SPACING.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-0.5 rounded-md border border-border bg-panel p-4 sm:flex-row sm:items-center sm:gap-6">
              <span className="w-44 shrink-0 text-sm font-semibold text-foreground">{k}</span>
              <span className="text-[13px] text-muted-foreground">{v}</span>
            </div>
          ))}
        </div>
      </section>

      <Alert testid="guide-arabic-font" title="Arabic typography for production">
        This mockup relies on system Arabic fallbacks. In WordPress, load{" "}
        <strong className="text-foreground">IBM Plex Sans Arabic</strong> (or Cairo) via Elementor's font settings and
        assign it as the primary font for the Arabic locale — both are open-licence Google Fonts, pair cleanly with
        Manrope/Plus Jakarta Sans, and carry full Arabic + Latin coverage. Serve woff2 only.
      </Alert>
    </div>
  );
}
