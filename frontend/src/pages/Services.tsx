import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { useLang, pick } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { useSiteContent } from "@/lib/useSiteContent";
import { IMG, TEL_HREF, waHref } from "@/lib/business";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

// Services — one verified-service block each, alternating image sides, every block
// ending in a real conversion action. Hash links (#slug) deep-link from footer/nav.
export default function Services() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <>
      <PageHero testid="services" kicker={t("services.kicker")} title={t("p.services.h1")} sub={t("p.services.sub")} image={IMG.fitting} />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {content.services.map((s, i) => (
              <Reveal key={s.slug} delay={40}>
                <article
                  id={s.slug}
                  data-testid={`service-block-${s.slug}`}
                  className={cn(
                    "grid overflow-hidden rounded-lg border border-zinc-800/80 bg-panel md:grid-cols-2",
                  )}
                >
                  <div className={cn("relative min-h-56 md:min-h-72", i % 2 === 1 && "md:order-2")}>
                    <img
                      src={s.image}
                      alt={pick(lang, s.name_en, s.name_ar)}
                      loading="lazy"
                      width={1200}
                      height={800}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-0 bg-[linear-gradient(to_top,rgba(11,12,14,0.55),transparent_60%)]",
                        i % 2 === 1 && "md:bg-[linear-gradient(to_top,rgba(11,12,14,0.55),transparent_60%)]",
                      )}
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-10">
                    <span className="font-heading text-xs font-extrabold tracking-[0.25em] text-gold" dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-3 font-heading text-xl font-bold tracking-tight sm:text-2xl">
                      {pick(lang, s.name_en, s.name_ar)}
                    </h2>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {pick(lang, s.desc_en, s.desc_ar)}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={waHref(`Service enquiry: ${s.name_en}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`service-book-${s.slug}`}
                        className="inline-flex h-10 items-center gap-2 rounded-md bg-gold px-5 text-[13px] font-bold text-ink transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                        {t("p.services.book")}
                      </a>
                      <a
                        href={TEL_HREF}
                        data-testid={`service-call-${s.slug}`}
                        className="inline-flex h-10 items-center gap-2 rounded-md border border-zinc-700 px-5 text-[13px] font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden />
                        {t("location.call")}
                      </a>
                      <Link
                        to="/#enquiry"
                        data-testid={`service-quote-${s.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-gold hover:text-gold-soft"
                      >
                        {t("services.enquire")}
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p data-testid="services-page-note" className="mt-10 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
              {t("services.note")}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
