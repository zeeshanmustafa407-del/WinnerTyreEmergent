import { useLang } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/Reveal";

// Privacy Policy — short, accurate, bilingual. Describes exactly what this site collects.
const SECTIONS = [
  { h: "p.privacy.1h", p: "p.privacy.1" },
  { h: "p.privacy.2h", p: "p.privacy.2" },
  { h: "p.privacy.3h", p: "p.privacy.3" },
  { h: "p.privacy.4h", p: "p.privacy.4" },
  { h: "p.privacy.5h", p: "p.privacy.5" },
];

export default function Privacy() {
  const { t } = useLang();
  usePageMeta(
    t("p.privacy.h1") + " — Winner Tyre Trading",
    "Privacy policy for the Winner Tyre Trading website — what enquiry data is collected and how it is used.",
  );

  return (
    <>
      <PageHero testid="privacy" kicker={t("footer.privacy")} title={t("p.privacy.h1")} />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            {SECTIONS.map((s) => (
              <div key={s.h} data-testid={`privacy-${s.h}`} className="mb-9">
                <h2 className="font-heading text-lg font-bold tracking-tight">{t(s.h)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(s.p)}</p>
              </div>
            ))}
            <p className="border-t border-border pt-6 text-xs text-muted-foreground">
              {t("p.privacy.updated")}: 2026
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
