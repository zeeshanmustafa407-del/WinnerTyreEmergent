import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert } from "./Alert";

// Guide tab 2 — the exact design tokens to enter into Elementor Site Settings.
const COLORS: [string, string, string][] = [
  ["Page background", "#0B0C0E", "Body background — near-black graphite"],
  ["Panel", "#121418", "Cards, header glass, footer"],
  ["Panel elevated", "#1A1D24", "Hover panels, secondary surfaces, inputs at rest"],
  ["Brand gold", "#DAA520", "Primary accent: buttons, links, kicker labels, CTA band"],
  ["Gold hover", "#F5C242", "Button hover state, active nav"],
  ["Gold deep", "#8A6D1C", "Kicker + numerals on the light band"],
  ["Gold tint", "#221A08", "Badges, gold-border callouts, 24/7 banner gradient"],
  ["Text primary", "#F4F4F5", "Body text on dark"],
  ["Text muted", "#A1A1AA", "Secondary text, captions"],
  ["Border", "rgba(255,255,255,0.08)", "All 1px card/section borders"],
  ["Light band bg", "#F8FAFC", "The single light section (Why Choose Us)"],
  ["Light band text", "#090A0C", "Headings on the light band"],
  ["Error", "#EF4444", "Form errors"],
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
  ["Shadow", "0 12px 40px rgba(0,0,0,0.6) on elevated elements only"],
  ["Touch targets", "min 44×44px on mobile (Apple HIG)"],
];

export function TokensTab() {
  return (
    <div className="space-y-10">
      <section data-testid="guide-colors">
        <h3 className="font-heading text-lg font-bold tracking-tight">1 · Global colours</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Enter under <strong className="text-foreground">Site Settings → Global Colors</strong>. Derived from the
          shop's actual emblem (gold #DAA520, black, white) — one accent, restrained.
        </p>
        <div className="mt-5 overflow-x-auto rounded-md border border-zinc-800">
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
                      <span className="h-4 w-4 rounded-sm border border-zinc-700" style={{ background: value.startsWith("#") ? value : "rgba(255,255,255,0.08)" }} aria-hidden />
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
        <div className="mt-5 overflow-x-auto rounded-md border border-zinc-800">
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
            <div key={k} className="flex flex-col gap-0.5 rounded-md border border-zinc-800 bg-panel p-4 sm:flex-row sm:items-center sm:gap-6">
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
