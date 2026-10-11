import { ArrowUpRight, Info } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { useSiteContent } from "@/lib/useSiteContent";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/home/Stars";
import { IMG } from "@/lib/business";

// Reviews — every genuine Google review shown verbatim, plus the live rating badge
// that links to the shop's Google Business Profile.
export default function ReviewsPage() {
  const { t } = useLang();
  const { content } = useSiteContent();
  const b = content.business;

  return (
    <>
      <PageHero testid="reviews" kicker={t("reviews.kicker")} title={t("p.reviews.h1")} sub={t("p.reviews.sub")} image={IMG.wheel} />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-gold/30 bg-gradient-to-r from-gold-tint to-panel p-6 rtl:bg-gradient-to-l sm:p-8">
              <div className="flex items-center gap-6">
                <p className="font-heading text-6xl font-extrabold tracking-tight text-gold" dir="ltr">
                  {b.rating}
                </p>
                <div>
                  <Stars rating={5} className="h-4 w-4" />
                  <p data-testid="reviews-page-count" className="mt-2 text-sm text-muted-foreground" dir="ltr">
                    {b.review_count} Google reviews
                  </p>
                </div>
              </div>
              <a
                href={b.gbp_url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="reviews-page-google-button"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-gold px-6 text-sm font-bold text-ink transition-all duration-200 hover:bg-gold-soft"
              >
                {t("reviews.googleCta")}
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </a>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.reviews.map((r, i) => (
              <Reveal key={r.date_text + i} delay={(i % 3) * 60}>
                <figure
                  data-testid={`reviews-page-card-${i + 1}`}
                  className="flex h-full flex-col rounded-lg border border-border bg-panel p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/40"
                >
                  <Stars rating={r.rating} />
                  <blockquote className="mt-4 flex-1 text-[13px] leading-relaxed text-muted-foreground">{r.text}</blockquote>
                  <figcaption className="mt-5 border-t border-border pt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground" dir="ltr">
                    {r.source} · {r.date_text}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p data-testid="reviews-verbatim-note" className="mt-8 flex max-w-3xl items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {t("reviews.sub")} — {t("reviews.gbpNote")}.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
