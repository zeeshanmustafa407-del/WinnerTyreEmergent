import { ImageIcon, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";
import { IMG, TEL_HREF } from "@/lib/business";
import { cn } from "@/lib/utils";

// Section 8 — workshop imagery. These are representative placeholder photographs; the
// section copy and the implementation guide say so plainly — the owner's authentic
// workshop photos replace them at launch (same crops, same slots).
const SHOTS = [
  { src: IMG.bays, cap: "Service bays", offset: "" },
  { src: IMG.fitting, cap: "Mounting & fitting", offset: "lg:mt-10" },
  { src: IMG.balancer, cap: "Computerised balancing", offset: "" },
  { src: IMG.pile, cap: "Tyre stock", offset: "lg:mt-10" },
];

export function WorkshopGallery() {
  const { t } = useLang();
  return (
    <section data-testid="workshop-section" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker={t("workshop.kicker")} title={t("workshop.h2")} sub={t("workshop.sub")} testid="workshop" />
          <a
            href={TEL_HREF}
            data-testid="workshop-call-button"
            className="mb-1 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {t("workshop.openCta")}
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SHOTS.map((s, i) => (
            <Reveal key={s.cap} delay={i * 80} className={cn(s.offset)}>
              <figure
                data-testid={`workshop-photo-${i + 1}`}
                className="group relative overflow-hidden rounded-lg border border-zinc-800/80"
              >
                <img
                  src={s.src}
                  alt={`Tyre workshop — ${s.cap.toLowerCase()} (placeholder imagery)`}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="h-72 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 lg:h-80"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 text-xs font-semibold tracking-wide text-zinc-200">
                  {s.cap}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p
            data-testid="workshop-placeholder-note"
            className="mt-6 flex max-w-3xl items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground"
          >
            <ImageIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            {t("workshop.note")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
