import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { TEL_HREF } from "@/lib/business";
import type { Service } from "@/lib/types";

// Section 5 — services, deliberately NOT a uniform card grid: one tall feature card,
// two mid cards, a three-across row, then a wide 24/7 banner as the rhythm break.
function ServiceCard({
  service,
  className,
  tall = false,
  index,
}: {
  service: Service;
  className?: string;
  tall?: boolean;
  index: number;
}) {
  const { t, lang } = useLang();
  return (
    <Reveal delay={(index % 3) * 80} className={cn("h-full", className)}>
      <article
        data-testid={`service-card-${service.slug}`}
        className={cn(
          "group relative flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-lg border border-border bg-panel transition-all duration-200 hover:-translate-y-1 hover:border-gold/40",
          tall && "min-h-80",
        )}
      >
        <img
          src={service.image}
          alt={pick(lang, service.name_en, service.name_ar)}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,12,14,0.95)_8%,rgba(11,12,14,0.45)_55%,rgba(11,12,14,0.15)_100%)]"
        />
        <div className="relative p-5 sm:p-6">
          <h3 className={cn("font-heading font-bold tracking-tight text-white", tall ? "text-2xl" : "text-lg")}>
            {pick(lang, service.name_en, service.name_ar)}
          </h3>
          <p className={cn("mt-2 max-w-md text-[13px] leading-relaxed text-muted-foreground", tall && "text-sm")}>
            {pick(lang, service.desc_en, service.desc_ar)}
          </p>
          <div className="mt-4 flex items-center gap-5">
            <a
              href="#enquiry"
              data-testid={`service-enquire-${service.slug}`}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-gold transition-colors duration-200 hover:text-gold-soft"
            >
              {t("services.enquire")}
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
            </a>
            <Link
              to={`/services#${service.slug}`}
              data-testid={`service-details-${service.slug}`}
              className="text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {t("services.details") ?? ""}
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ServicesSection() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const [first, ...rest] = content.services;

  return (
    <section data-testid="services-section" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead kicker={t("services.kicker")} title={t("services.h2")} sub={t("services.sub")} testid="services" />
          <Link
            to="/services"
            data-testid="services-view-all-button"
            className="mb-1 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
          >
            {t("services.viewAll")}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {first ? <ServiceCard service={first} tall index={0} className="md:col-span-7 md:row-span-2" /> : null}
          {rest.slice(0, 2).map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i + 1} className="md:col-span-5" />
          ))}
          {rest.slice(2, 5).map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i + 3} className="md:col-span-4" />
          ))}
        </div>

        {/* wide 24/7 banner — rhythm break + direct call */}
        {rest.length > 5 && rest[5] ? (
          <Reveal delay={120}>
            <article
              data-testid="service-card-24hour"
              className="mt-4 flex flex-col items-start gap-6 overflow-hidden rounded-lg border border-gold/30 bg-gradient-to rtl:bg-gradient-to-l from-gold-tint to-panel p-6 sm:flex-row sm:items-center sm:justify-between md:p-8"
            >
              <div className="max-w-xl">
                <h3 className="font-heading text-xl font-bold tracking-tight text-gold sm:text-2xl">
                  {pick(lang, rest[5].name_en, rest[5].name_ar)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pick(lang, rest[5].desc_en, rest[5].desc_ar)}
                </p>
              </div>
              <a
                href={TEL_HREF}
                data-testid="service-24hour-call-button"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-gold px-6 text-sm font-bold text-ink transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {t("final.call")}
              </a>
            </article>
          </Reveal>
        ) : null}

        <Reveal>
          <p data-testid="services-verified-note" className="mt-8 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
            {t("services.note")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
