import { Clock, MapPin, Navigation, Star } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { useSiteContent } from "@/lib/useSiteContent";
import { IMG, MAPS_URL } from "@/lib/business";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/Reveal";

// About — built strictly from verified profile facts: 24/7 hours, address, the 4.8
// Google rating, and what customers themselves confirm in reviews. No invented history.
export default function About() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const b = content.business;

  const blocks = [
    { h: "p.about.1h", p: "p.about.1" },
    { h: "p.about.2h", p: "p.about.2" },
    { h: "p.about.3h", p: "p.about.3" },
  ];

  return (
    <>
      <PageHero testid="about" kicker={t("nav.about")} title={t("p.about.h1")} sub={t("footer.blurb")} image={IMG.dohaMoon} />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div className="space-y-10">
            {blocks.map((blk, i) => (
              <Reveal key={blk.h} delay={i * 60}>
                <div data-testid={`about-block-${i + 1}`}>
                  <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">{t(blk.h)}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{t(blk.p)}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={150}>
              <figure data-testid="about-photo" className="overflow-hidden rounded-lg border border-border">
                <img
                  src={IMG.dohaNight}
                  alt="Doha skyline at night"
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="h-64 w-full object-cover"
                />
                <figcaption className="border-t border-border bg-panel px-4 py-3 text-xs text-muted-foreground">
                  {t("footer.mv")}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <aside>
            <Reveal delay={100}>
              <div data-testid="about-facts-card" className="rounded-lg border border-border bg-panel p-6">
                <h3 className="font-heading text-base font-bold tracking-tight">{t("p.about.areaH")}</h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <span className="text-muted-foreground">{pick(lang, b.address_en, b.address_ar)}<br />
                      <span className="text-xs text-muted-foreground">{pick(lang, b.area_en, b.area_ar)}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <span className="text-muted-foreground">{pick(lang, b.hours_en, b.hours_ar)}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 fill-gold text-gold" aria-hidden />
                    <span className="text-muted-foreground" dir="ltr">
                      {b.rating} · {b.review_count} Google reviews
                    </span>
                  </li>
                </ul>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="about-directions-button"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-gold text-sm font-bold text-ink transition-all duration-200 hover:bg-gold-soft"
                >
                  <Navigation className="h-4 w-4" aria-hidden />
                  {t("location.directions")}
                </a>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{t("p.about.area")}</p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
