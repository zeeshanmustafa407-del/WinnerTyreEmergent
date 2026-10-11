import { useSearchParams } from "react-router-dom";
import { useLang, pick } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { useSiteContent } from "@/lib/useSiteContent";
import { TEL_HREF } from "@/lib/business";
import { PageHero } from "@/components/layout/PageHero";
import { LocationSection } from "@/components/home/LocationSection";
import { TyreEnquiryTool } from "@/components/home/TyreEnquiryTool";

// Contact — contact rows + live map on top, the working tyre-enquiry form below.
// ?service=<slug> prefills the form notes (used by service-page "Enquire" links).
export default function Contact() {
  const { t, lang } = useLang();
  const { content } = useSiteContent();
  const [params] = useSearchParams();
  const serviceSlug = params.get("service");
  const service = content.services.find((s) => s.slug === serviceSlug);

  return (
    <>
      <PageHero testid="contact" kicker={t("nav.contact")} title={t("p.contact.h1")} sub={t("p.contact.sub")} />

      <LocationSection />

      <TyreEnquiryTool
        key={serviceSlug ?? "none"}
        prefillService={service ? pick(lang, service.name_en, service.name_ar) : undefined}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p data-testid="contact-form-note" className="max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
            {t("p.contact.formB")} —{" "}
            <a href={TEL_HREF} data-testid="contact-phone-link" className="font-bold text-gold hover:underline" dir="ltr">
              {content.business.phone}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
