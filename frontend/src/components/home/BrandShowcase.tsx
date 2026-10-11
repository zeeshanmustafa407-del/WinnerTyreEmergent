import { ArrowUpRight, Info, Star } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";

// Section 4 — trust: a typographic marquee of sourced brands + the verified Google rating.
// Wordmarks are deliberately typographic (no fabricated dealer logos, no unauthorised claims).
export function BrandShowcase() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const brands = content.brands;
  const loop = [...brands, ...brands];

  return (
    <section data-testid="brands-section" className="border-y border-zinc-800/80 bg-panel">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker={t("brands.kicker")} title={t("brands.h2")} sub={t("brands.sub")} testid="brands" />
          <a
            href={content.business.gbp_url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="brands-google-badge"
            className="mb-1 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-[#221A08] px-4 py-2 text-sm font-semibold text-gold transition-colors duration-200 hover:border-gold/60"
          >
            <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
            {t("brands.ratingBadge")}
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
          </a>
        </div>
      </div>

      <div data-testid="brands-marquee" className="marquee relative mt-10 overflow-hidden border-y border-zinc-800/60 py-7">
        <div className="marquee-track flex w-max items-center gap-14 px-7">
          {loop.map((b, i) => (
            <div key={`${b.name}-${i}`} className="flex items-baseline gap-3 whitespace-nowrap" dir="ltr">
              <span className="font-heading text-2xl font-extrabold tracking-tight text-zinc-500 transition-colors duration-200 hover:text-gold">
                {b.name}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">{b.origin_en}</span>
            </div>
          ))}
        </div>
        {/* edge fades */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 start-0 w-20 bg-gradient-to-r from-panel to-transparent rtl:bg-gradient-to-l" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 end-0 w-20 bg-gradient-to-l from-panel to-transparent rtl:bg-gradient-to-r" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <Reveal>
          <p data-testid="brands-disclaimer" className="mt-8 flex max-w-3xl items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            {t("brands.disclaimer")}
          </p>
        </Reveal>

        {/* brand detail chips — origin + class for the flagship eight */}
        <Reveal delay={90}>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {brands.slice(0, 8).map((b) => (
              <div
                key={b.name}
                data-testid={`brand-chip-${b.name.toLowerCase()}`}
                className="rounded-md border border-zinc-800/80 bg-card px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/40"
              >
                <p className="font-heading text-sm font-bold" dir="ltr">
                  {b.name}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {pick(lang, b.tier_en, b.tier_ar)} · {pick(lang, b.origin_en, b.origin_ar)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
