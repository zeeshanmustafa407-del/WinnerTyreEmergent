import { Link } from "react-router-dom";
import { MapPin, Phone, Star } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { IMG, TEL_HREF } from "@/lib/business";

// Section 3 — hero. Cinematic single image, hard left scrim, two conversion actions.
// The image is the LCP element: eager, high priority, never lazy.
export function Hero() {
  const { t } = useLang();
  return (
    <section data-testid="hero" className="noise relative isolate overflow-hidden">
      <img
        src={IMG.hero}
        alt="Performance tyre and alloy wheel close-up"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        width={2000}
        height={1250}
        fetchPriority="high"
      />
      {/* left scrim — mirrored under RTL */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(11,12,14,0.95)_0%,rgba(11,12,14,0.82)_50%,rgba(11,12,14,0.5)_100%)] rtl:bg-[linear-gradient(to_left,rgba(11,12,14,0.95)_0%,rgba(11,12,14,0.82)_50%,rgba(11,12,14,0.5)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-b from-transparent to-background" />

      <div className="mx-auto flex max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 sm:py-28 md:min-h-[86svh] lg:px-8">
        <div className="max-w-2xl">
          <div className="rise-in flex flex-wrap items-center gap-3" style={{ animationDelay: "60ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-[#221A08]/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              {t("hero.eyebrow")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/70 bg-zinc-950/70 px-3 py-1.5 text-[11px] font-semibold text-zinc-200">
              <Star className="h-3 w-3 fill-gold text-gold" aria-hidden />
              {t("hero.proofRating")}
            </span>
          </div>

          <h1
            data-testid="hero-heading"
            className="rise-in mt-7 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "150ms" }}
          >
            {t("hero.h1a")}
            <br />
            <span className="text-gold">{t("hero.h1b")}</span>
          </h1>

          <p
            data-testid="hero-subheading"
            className="rise-in mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
            style={{ animationDelay: "260ms" }}
          >
            {t("hero.sub")}
          </p>

          <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "370ms" }}>
            <a
              href={TEL_HREF}
              data-testid="hero-call-now-button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-7 text-sm font-bold text-ink shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {t("hero.ctaCall")}
            </a>
            <Link
              to="/services"
              data-testid="hero-services-button"
              className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-500/60 bg-zinc-950/40 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-gold hover:text-gold"
            >
              {t("hero.ctaServices")}
            </Link>
          </div>

          <dl
            data-testid="hero-proof-strip"
            className="rise-in mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[13px] text-zinc-300"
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
      </div>
    </section>
  );
}
