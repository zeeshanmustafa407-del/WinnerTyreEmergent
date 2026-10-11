import { useLang } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/Reveal";

// Terms & Conditions — quotes/availability, repairs, warranty, site content. Plain language.
const SECTIONS = [
  { h: "p.terms.1h", p: "p.terms.1" },
  { h: "p.terms.2h", p: "p.terms.2" },
  { h: "p.terms.3h", p: "p.terms.3" },
  { h: "p.terms.4h", p: "p.terms.4" },
];

export default function Terms() {
  const { t } = useLang();
  usePageMeta(
    t("p.terms.h1") + " — Winner Tyre Trading",
    "Terms and conditions for Winner Tyre Trading — quotes, repairs, warranty and website content.",
  );

  return (
    <>
      <PageHero testid="terms" kicker={t("footer.terms")} title={t("p.terms.h1")} />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            {SECTIONS.map((s) => (
              <div key={s.h} data-testid={`terms-${s.h}`} className="mb-9">
                <h2 className="font-heading text-lg font-bold tracking-tight">{t(s.h)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(s.p)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
