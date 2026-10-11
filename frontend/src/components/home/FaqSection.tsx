import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

// Section 12 — FAQ accordion (grid-rows transition — smooth, dependency-free, and
// animation-free under reduced-motion). Answers are verified facts only.
export function FaqSection() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section data-testid="faq-section" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-8">
        <div>
          <SectionHead kicker={t("faq.kicker")} title={t("faq.h2")} testid="faq" />
        </div>
        <div>
          {content.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q_en} delay={i * 50}>
                <div
                  data-testid={`faq-item-${i + 1}`}
                  className={cn(
                    "border-b border-zinc-800/80 transition-colors duration-200",
                    isOpen && "border-gold/30",
                  )}
                >
                  <button
                    type="button"
                    data-testid={`faq-item-${i + 1}-button`}
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-start"
                  >
                    <span className={cn("font-heading text-[15px] font-bold tracking-tight sm:text-base", isOpen ? "text-gold" : "text-foreground")}>
                      {pick(lang, f.q_en, f.q_ar)}
                    </span>
                    <ChevronDown
                      className={cn("h-4 w-4 shrink-0 text-gold transition-transform duration-300", isOpen && "rotate-180")}
                      aria-hidden
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="pb-6 pe-8 text-sm leading-relaxed text-muted-foreground">{pick(lang, f.a_en, f.a_ar)}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
