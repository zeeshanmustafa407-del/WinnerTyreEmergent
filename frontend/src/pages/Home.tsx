import { useLang } from "@/lib/i18n";
import { usePageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { BrandShowcase } from "@/components/home/BrandShowcase";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TyreEnquiryTool } from "@/components/home/TyreEnquiryTool";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WorkshopGallery } from "@/components/home/WorkshopGallery";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { LocationSection } from "@/components/home/LocationSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";

// The homepage — all fourteen sections in the specified order.
export default function Home() {
  const { lang } = useLang();
  usePageMeta(
    lang === "ar"
      ? "وينر تاير تريدينج — محل إطارات الدوحة على مدار الساعة"
      : "Winner Tyre Trading — 24/7 Tyre Shop in Doha, Qatar",
    lang === "ar"
      ? "إطارات أصلية، تركيب وموازنة وإصلاح ثقوب وتغيير زيت وفرامل — مفتوح ٢٤ ساعة في شارع الكسارات، الدوحة. اتصل +974 5514 8736."
      : "Doha's 24-hour tyre shop on Al Kassarat St, Ain Khaled — genuine-brand tyres, fitting, balancing, puncture repair, oil change and brakes. Call +974 5514 8736.",
  );

  return (
    <>
      <Hero />
      <BrandShowcase />
      <ServicesSection />
      <TyreEnquiryTool />
      <WhyChooseUs />
      <WorkshopGallery />
      <HowItWorks />
      <ReviewsSection />
      <LocationSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
