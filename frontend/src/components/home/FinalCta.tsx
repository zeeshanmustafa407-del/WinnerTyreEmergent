import { MessageCircle, Navigation, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import { MAPS_URL, TEL_HREF, waHref } from "@/lib/business";

// Section 13 — the closing conversion push: the shop's single strongest fact is that it
// is open 24/7, so the band leads with it and gives all three actions.
export function FinalCta() {
  const { t } = useLang();
  return (
    <section data-testid="final-cta" className="bg-gold text-ink">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 data-testid="final-cta-heading" className="font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
                {t("final.h2")}
              </h2>
              <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-ink/80">{t("final.sub")}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={TEL_HREF}
                data-testid="final-call-button"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-7 text-sm font-bold text-gold transition-all duration-200 hover:bg-zinc-900 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {t("final.call")}
              </a>
              <a
                href={waHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="final-whatsapp-button"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border-2 border-ink/70 px-7 text-sm font-bold text-ink transition-all duration-200 hover:bg-ink/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {t("final.wa")}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="final-directions-button"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border-2 border-ink/70 px-7 text-sm font-bold text-ink transition-all duration-200 hover:bg-ink/10"
              >
                <Navigation className="h-4 w-4" aria-hidden />
                {t("final.dir")}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
