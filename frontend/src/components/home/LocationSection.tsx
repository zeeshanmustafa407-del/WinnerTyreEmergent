import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { useSiteContent } from "@/lib/useSiteContent";
import { SectionHead } from "@/components/layout/SectionHead";
import { Reveal } from "@/components/Reveal";
import { TEL_HREF, waHref } from "@/lib/business";

// Section 11 — location & contact: verified address, 24/7 hours, click-to-call, WhatsApp,
// email, and a live Google Maps embed with a directions deep-link.
export function LocationSection() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const b = content.business;

  const rows = [
    {
      icon: MapPin,
      label: t("location.addressL"),
      value: pick(lang, b.address_en, b.address_ar),
      sub: pick(lang, b.area_en, b.area_ar),
      testid: "address",
    },
    {
      icon: Clock,
      label: t("location.hoursL"),
      value: pick(lang, b.hours_en, b.hours_ar),
      sub: "24/7",
      testid: "hours",
    },
    {
      icon: Phone,
      label: t("location.phoneL"),
      value: b.phone,
      href: TEL_HREF,
      ltr: true,
      testid: "phone",
    },
    {
      icon: MessageCircle,
      label: t("location.waL"),
      value: b.phone,
      href: waHref(),
      external: true,
      ltr: true,
      testid: "whatsapp",
    },
    {
      icon: Mail,
      label: t("location.emailL"),
      value: b.email,
      href: `mailto:${b.email}`,
      ltr: true,
      testid: "email",
    },
  ];

  return (
    <section data-testid="location-section" className="border-y border-zinc-800/80 bg-panel">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead kicker={t("location.kicker")} title={t("location.h2")} sub={t("location.sub")} testid="location" />
          <div className="mt-8 space-y-5">
            {rows.map((r) => (
              <Reveal key={r.testid}>
                <div data-testid={`location-row-${r.testid}`} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-card">
                    <r.icon className="h-4 w-4 text-gold" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{r.label}</p>
                    {r.href ? (
                      <a
                        href={r.href}
                        {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        data-testid={`location-link-${r.testid}`}
                        className="mt-0.5 block text-sm font-semibold text-foreground transition-colors hover:text-gold"
                        dir={r.ltr ? "ltr" : undefined}
                      >
                        {r.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-semibold text-foreground">{r.value}</p>
                    )}
                    {r.sub ? <p className="text-xs text-muted-foreground">{r.sub}</p> : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={b.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="location-directions-button"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-gold px-6 text-sm font-bold text-ink transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
              >
                <Navigation className="h-4 w-4" aria-hidden />
                {t("location.directions")}
              </a>
              <a
                href={TEL_HREF}
                data-testid="location-call-button"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-zinc-700 px-6 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {t("location.call")}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="min-h-80">
          <div className="h-full overflow-hidden rounded-lg border border-zinc-800/80">
            <iframe
              src={b.maps_embed}
              title="Winner Tyre Trading on Google Maps — 26 Al Kassarat St, Doha"
              data-testid="location-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-80 w-full"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
