import { useLang } from "@/lib/i18n";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";

// Section 9 — the process, adapted to how the shop actually works: quote → confirm →
// drive in (24/7) → fitted while you wait.
const STEPS = [
  { t: "how.1t", b: "how.1b" },
  { t: "how.2t", b: "how.2b" },
  { t: "how.3t", b: "how.3b" },
  { t: "how.4t", b: "how.4b" },
];

export function HowItWorks() {
  const { t } = useLang();
  return (
    <section data-testid="how-section" className="border-y border-zinc-800/80 bg-panel">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead kicker={t("how.kicker")} title={t("how.h2")} testid="how" />
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* connector line (desktop) */}
          <div aria-hidden className="absolute start-0 end-0 top-5 hidden h-px bg-zinc-800 lg:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 90}>
              <div data-testid={`how-step-${i + 1}`} className="relative">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-background font-heading text-sm font-extrabold text-gold" dir="ltr">
                  {i + 1}
                </div>
                <h3 className="mt-5 font-heading text-base font-bold tracking-tight">{t(s.t)}</h3>
                <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">{t(s.b)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
