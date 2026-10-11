import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";

// Section 7 — the one ink band on an otherwise white page. It breaks the vertical rhythm
// exactly where the argument turns from "what we do" to "why us", and lets the logo gold
// read at full strength. Four advantages, all backed by verified profile facts or verbatim
// review quotes — no invented superlatives.
const KEYS = [
  { t: "why.1t", b: "why.1b" },
  { t: "why.2t", b: "why.2b" },
  { t: "why.3t", b: "why.3b" },
  { t: "why.4t", b: "why.4b" },
];

export function WhyChooseUs() {
  const { t } = useLang();
  return (
    <section data-testid="why-section" className="noise relative bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p
            data-testid="why-kicker"
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold"
          >
            <span className="h-px w-8 bg-gold" aria-hidden />
            {t("why.kicker")}
          </p>
          <h2
            data-testid="why-heading"
            className="mt-4 max-w-lg font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            {t("why.h2")}
          </h2>
          <p
            className="mt-10 font-heading text-[8rem] font-extrabold leading-none tracking-tighter text-gold/25 select-none sm:text-[10rem]"
            aria-hidden
          >
            4.8
          </p>
          <p className="mt-2 text-sm font-semibold text-white/60" dir="ltr">
            Google rating — 19 reviews
          </p>
        </div>
        <div>
          {KEYS.map((k, i) => (
            <Reveal key={k.t} delay={i * 70}>
              <div
                data-testid={`why-item-${i + 1}`}
                className="flex gap-6 border-t border-white/15 py-7 first:border-t-0 first:pt-0 lg:first:pt-7"
              >
                <span className="font-heading text-sm font-extrabold tracking-widest text-gold" dir="ltr">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold tracking-tight text-white">{t(k.t)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t(k.b)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
