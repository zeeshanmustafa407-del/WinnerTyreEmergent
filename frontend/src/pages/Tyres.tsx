import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { useSiteContent } from "@/lib/useSiteContent";
import { brandLogo } from "@/lib/brandLogos";
import { IMG, waHref } from "@/lib/business";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/Reveal";
import { SidewallDiagram } from "@/components/home/TyreEnquiryTool";

// Tyres & Brands — the sourced-brand catalogue, honest availability note, and the
// sidewall explainer that feeds the enquiry tool.
export default function Tyres() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();

  return (
    <>
      <PageHero
        testid="tyres"
        kicker={t("brands.kicker")}
        title={t("p.tyres.h1")}
        sub={t("p.tyres.sub")}
        image={IMG.tread}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.brands.map((b, i) => (
              <Reveal key={b.name} delay={(i % 4) * 70}>
                <article
                  data-testid={`tyres-brand-card-${b.name.toLowerCase()}`}
                  className="brand-logo-card group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_12px_32px_rgba(11,11,12,0.08)]"
                >
                  <div className="flex h-10 items-center" dir="ltr">
                    {brandLogo(b.name) ? (
                      <img
                        src={brandLogo(b.name)}
                        alt={`${b.name} logo`}
                        loading="lazy"
                        className="brand-logo h-7 w-auto max-w-[150px] object-contain"
                      />
                    ) : null}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-2" dir="ltr">
                    <h2 className="font-heading text-base font-bold tracking-tight">{b.name}</h2>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                      {pick(lang, b.tier_en, b.tier_ar)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t("brands.origin")}: {pick(lang, b.origin_en, b.origin_ar)}
                  </p>
                  <p className="mt-4 flex-1 text-[13px] leading-relaxed text-muted-foreground">{pick(lang, b.desc_en, b.desc_ar)}</p>
                  <a
                    href={waHref(`Tyre enquiry — brand: ${b.name}. Please share available sizes and today's price.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`brand-ask-${b.name.toLowerCase()}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-gold transition-colors hover:text-gold-soft"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                    {t("brands.askCta")}
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p data-testid="tyres-availability-note" className="mt-8 flex max-w-3xl items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              {t("p.tyres.note")}
            </p>
          </Reveal>
        </div>
      </section>

      <section data-testid="tyres-size-explainer" className="border-y border-border bg-panel">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{t("p.tyres.sizeH")}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{t("p.tyres.ctaB")}</p>
            <Link
              to="/contact"
              data-testid="tyres-enquiry-cta"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-gold px-7 text-sm font-bold text-ink transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t("p.tyres.ctaH")}
            </Link>
          </div>
          <Reveal delay={120}>
            <SidewallDiagram />
          </Reveal>
        </div>
      </section>
    </>
  );
}
