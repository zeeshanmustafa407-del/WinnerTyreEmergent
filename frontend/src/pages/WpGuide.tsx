import { usePageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StackTab } from "@/components/guide/StackTab";
import { TokensTab } from "@/components/guide/TokensTab";
import { BuilderTab } from "@/components/guide/BuilderTab";
import { CssTab } from "@/components/guide/CssTab";
import { SeoFormsQaTab } from "@/components/guide/SeoFormsQaTab";

// The WordPress & Elementor implementation blueprint — the working handoff that turns the
// design presentation (every other page of this app) into the client's production site.
// English-only by design: it targets the implementing developer, not the shop's customers.
export default function WpGuide() {
  usePageMeta(
    "WordPress & Elementor Implementation Guide — Winner Tyre Trading",
    "Agency-grade blueprint for rebuilding the Winner Tyre Trading design in WordPress + Elementor: global tokens, theme builder specs, custom CSS, LocalBusiness schema, bilingual setup and QA gate.",
  );

  return (
    <>
      <PageHero
        testid="wp-guide"
        kicker="Deliverable · Handoff"
        title="WordPress & Elementor Implementation Guide"
        sub="This app is the interactive design presentation. This page is the build specification a WordPress developer needs to reproduce it pixel-for-pixel: global tokens, container structure, copy-paste CSS/JS, schema, form wiring and the QA gate. The site itself is customer-facing in English and Arabic; this guide is the workshop document."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Tabs defaultValue="stack" data-testid="wp-guide-tabs">
            <TabsList className="mb-8 flex-wrap" data-testid="wp-guide-tablist">
              <TabsTrigger value="stack" data-testid="wp-guide-tab-stack">Stack &amp; Pages</TabsTrigger>
              <TabsTrigger value="tokens" data-testid="wp-guide-tab-tokens">Design Tokens</TabsTrigger>
              <TabsTrigger value="builder" data-testid="wp-guide-tab-builder">Build &amp; Containers</TabsTrigger>
              <TabsTrigger value="css" data-testid="wp-guide-tab-css">Custom CSS &amp; Motion</TabsTrigger>
              <TabsTrigger value="seo" data-testid="wp-guide-tab-seo">SEO, Forms &amp; QA</TabsTrigger>
            </TabsList>
            <TabsContent value="stack"><StackTab /></TabsContent>
            <TabsContent value="tokens"><TokensTab /></TabsContent>
            <TabsContent value="builder"><BuilderTab /></TabsContent>
            <TabsContent value="css"><CssTab /></TabsContent>
            <TabsContent value="seo"><SeoFormsQaTab /></TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
