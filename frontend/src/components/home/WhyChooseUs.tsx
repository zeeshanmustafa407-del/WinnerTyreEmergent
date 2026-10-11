import { useLang } from "@/lib/i18n";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";

// Section 7 — light inverse band for a hard section transition. Four advantages, all
// backed by verified profile facts or verbatim review quotes — no invented superlatives.
const KEYS = [
  { t: "why.1t", b: "why.1b" },
  { t: "why.2t", b: "why.2b" },
  { t: "why.3t", b: "why.3b" },
  { t: "why.4t", b: "why.4b" },
];

export function WhyChooseUs() {
  const { t } = useLang();
  return (
    <section data-testid="why-section" className="bg-[#F8FAFC] text-zinc-900">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead light kicker={t("why.kicker")} title={t("why.h2")} testid="why" />
          <p className="mt-8 font-heading text-[11rem] font-extrabold leading-none tracking-tighter text-zinc-200/80 select-none" aria-hidden>
            4.8
          </p>
          <p className="mt-2 text-sm font-semibold text-zinc-500" dir="ltr">
            Google rating — 19 reviews
          </p>
        </div>
        <div>
          {KEYS.map((k, i) => (
            <Reveal key={k.t} delay={i * 70}>
              <div data-testid={`why-item-${i + 1}`} className="flex gap-6 border-t border-zinc-300/70 py-7 first:border-t-0 first:pt-0 lg:first:pt-7">
                <span className="font-heading text-sm font-extrabold tracking-widest text-[#8A6D1C]" dir="ltr">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold tracking-tight text-zinc-900">{t(k.t)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{t(k.b)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
