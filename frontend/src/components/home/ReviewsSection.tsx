import { ArrowUpRight, Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";
import { Stars } from "./Stars";

// Section 10 — genuine Google reviews only, quoted verbatim, no invented names.
// The rating badge links to the live Google Business Profile.
export function ReviewsSection() {
  const { t } = useLang();
  const { content } = useSiteContent();
  const b = content.business;

  return (
    <section data-testid="reviews-section" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
          <div>
            <SectionHead kicker={t("reviews.kicker")} title={t("reviews.h2")} sub={t("reviews.sub")} testid="reviews" />
            <Reveal>
              <div className="mt-8 rounded-lg border border-border bg-panel p-6">
                <p className="font-heading text-6xl font-extrabold tracking-tight text-gold" dir="ltr">
                  {b.rating}
                </p>
                <div className="mt-3">
                  <Stars rating={5} className="h-4 w-4" />
                </div>
                <p data-testid="reviews-count" className="mt-2 text-[13px] text-muted-foreground">
                  {t("reviews.count")}
                </p>
                <a
                  href={b.gbp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="reviews-google-profile-button"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold transition-colors hover:text-gold-soft"
                >
                  {t("reviews.googleCta")}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {content.reviews.slice(0, 4).map((r, i) => (
              <Reveal key={r.date_text + i} delay={(i % 2) * 80} className={i % 2 === 1 ? "sm:mt-8" : ""}>
                <figure
                  data-testid={`review-card-${i + 1}`}
                  className="flex h-full flex-col rounded-lg border border-border bg-panel p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/40"
                >
                  <Quote className="h-5 w-5 text-gold/70" aria-hidden />
                  <blockquote className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">{r.text}</blockquote>
                  <figcaption className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <Stars rating={r.rating} />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground" dir="ltr">
                      {r.source} · {r.date_text}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
