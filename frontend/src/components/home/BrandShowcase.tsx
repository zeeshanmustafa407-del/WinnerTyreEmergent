import { ArrowUpRight, Info, Star } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { brandLogo } from "@/lib/brandLogos";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";

// Section 4 — trust: a marquee of the manufacturers' REAL logos (local SVG assets) plus the
// verified Google rating. Logos sit grey at rest and bloom into full brand colour on hover,
// which keeps eight mismatched palettes from fighting the white-and-gold identity.
export function BrandShowcase() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const brands = content.brands;
  const loop = [...brands, ...brands];

  return (
    <section data-testid="brands-section" className="border-y border-border bg-panel">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker={t("brands.kicker")} title={t("brands.h2")} sub={t("brands.sub")} testid="brands" />
          <a
            href={content.business.gbp_url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="brands-google-badge"
            className="mb-1 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gold-tint px-4 py-2 text-sm font-semibold text-gold-deep transition-colors duration-200 hover:border-gold"
          >
            <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
            {t("brands.ratingBadge")}
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
          </a>
        </div>
      </div>

      <div data-testid="brands-marquee" className="marquee relative mt-10 overflow-hidden border-y border-border bg-background py-8">
        <div className="marquee-track flex w-max items-center gap-16 px-8">
          {loop.map((b, i) => {
            const logo = brandLogo(b.name);
            return (
              <div key={`${b.name}-${i}`} className="flex shrink-0 items-center" dir="ltr">
                {logo ? (
                  <img
                    src={logo}
                    alt={`${b.name} tyres`}
                    loading="lazy"
                    className="brand-logo h-7 w-auto max-w-[150px] object-contain sm:h-8"
                  />
                ) : (
                  <span className="font-heading text-2xl font-extrabold tracking-tight text-muted-foreground">
                    {b.name}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {/* edge fades */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 start-0 w-20 bg-gradient-to-r from-background to-transparent rtl:bg-gradient-to-l" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 end-0 w-20 bg-gradient-to-l from-background to-transparent rtl:bg-gradient-to-r" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        {/* brand tiles — real logo + class/origin metadata */}
        <Reveal delay={90}>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {brands.slice(0, 8).map((b) => {
              const logo = brandLogo(b.name);
              return (
                <div
                  key={b.name}
                  data-testid={`brand-chip-${b.name.toLowerCase()}`}
                  className="brand-logo-card rounded-md border border-border bg-card px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[0_8px_24px_rgba(11,11,12,0.06)]"
                >
                  <div className="flex h-9 items-center" dir="ltr">
                    {logo ? (
                      <img
                        src={logo}
                        alt={`${b.name} logo`}
                        loading="lazy"
                        className="brand-logo h-6 w-auto max-w-[130px] object-contain"
                      />
                    ) : (
                      <span className="font-heading text-sm font-bold">{b.name}</span>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    {pick(lang, b.tier_en, b.tier_ar)} · {pick(lang, b.origin_en, b.origin_ar)}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal>
          <p data-testid="brands-disclaimer" className="mt-8 flex max-w-3xl items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
            {t("brands.disclaimer")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
