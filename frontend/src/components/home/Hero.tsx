import { Link } from "react-router-dom";
import { MapPin, Phone, Star } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { IMG, TEL_HREF } from "@/lib/business";

// Section 3 — hero, rebuilt for the white-and-gold identity: an asymmetric split with the
// headline on a clean white field (left) and the automotive photograph held in a gold-ruled
// frame (right). No dark scrim needed, so the type stays ink-on-white and fully legible.
// The photo is the LCP element: eager, high priority, never lazy.
export function Hero() {
  const { t } = useLang();
  return (
    <section data-testid="hero" className="noise relative isolate overflow-hidden bg-background">
      {/* warm gold wash anchoring the right half */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-1/2 bg-[radial-gradient(70%_70%_at_70%_30%,rgba(194,158,47,0.12),transparent_70%)] lg:block"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <div className="rise-in flex flex-wrap items-center gap-3" style={{ animationDelay: "60ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-tint px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-deep">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              {t("hero.eyebrow")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-semibold text-foreground">
              <Star className="h-3 w-3 fill-gold text-gold" aria-hidden />
              {t("hero.proofRating")}
            </span>
          </div>

          <h1
            data-testid="hero-heading"
            className="rise-in mt-7 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: "150ms" }}
          >
            {t("hero.h1a")}
            <br />
            <span className="relative inline-block text-gold-deep">
              {t("hero.h1b")}
              <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-gold" />
            </span>
          </h1>

          <p
            data-testid="hero-subheading"
            className="rise-in mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "260ms" }}
          >
            {t("hero.sub")}
          </p>

          <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "370ms" }}>
            <a
              href={TEL_HREF}
              data-testid="hero-call-now-button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-7 text-sm font-bold text-ink shadow-[0_10px_30px_rgba(194,158,47,0.35)] transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {t("hero.ctaCall")}
            </a>
            <Link
              to="/services"
              data-testid="hero-services-button"
              className="inline-flex h-12 items-center justify-center rounded-md border border-ink/20 px-7 text-sm font-semibold text-foreground transition-all duration-200 hover:border-gold hover:text-gold-deep"
            >
              {t("hero.ctaServices")}
            </Link>
          </div>

          <dl
            data-testid="hero-proof-strip"
            className="rise-in mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 text-[13px] text-muted-foreground"
            style={{ animationDelay: "480ms" }}
          >
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" aria-hidden />
              <dd>{t("hero.proofAddress")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
              <dd>{t("hero.proofReviews")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
              <dd>{t("hero.proofBrands")}</dd>
            </div>
          </dl>
        </div>

        {/* image column — offset gold frame, deliberately asymmetric */}
        <div className="rise-in relative" style={{ animationDelay: "320ms" }}>
          <div aria-hidden className="absolute -inset-3 -z-10 rounded-xl border border-gold/35 lg:-inset-5" />
          <img
            src={IMG.hero}
            alt="Performance tyre and alloy wheel close-up"
            className="h-72 w-full rounded-lg object-cover shadow-[0_24px_60px_rgba(11,11,12,0.18)] sm:h-96 lg:h-[30rem]"
            width={2000}
            height={1250}
            fetchPriority="high"
          />
          {/* floating 24/7 stat card */}
          <div className="absolute -bottom-5 start-4 rounded-lg border border-border bg-background/95 px-5 py-3 shadow-[0_16px_40px_rgba(11,11,12,0.14)] backdrop-blur-sm sm:start-6">
            <p className="font-heading text-2xl font-extrabold leading-none text-gold-deep" dir="ltr">
              24/7
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {t("ann.hours")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
