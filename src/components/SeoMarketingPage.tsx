import { JsonLd } from "@/components/JsonLd";
import { ServicePatternPage } from "@/components/service/ServicePatternPage";
import { breadcrumbJsonLd } from "@/lib/seo";
import { seoPageToServiceLayout } from "../../content/service-layouts";
import type { SeoPage } from "../../content/seo-pages";

type Props = {
  page: SeoPage;
  /** Optional primary CTA label. */
  ctaLabel?: string;
};

/**
 * SEO service/guide pages — same Slalom-pattern layout as /interior-design
 * and /smart-home, fed by seo-meta.csv via seoPageToServiceLayout.
 */
export function SeoMarketingPage({ page, ctaLabel = "Start a project" }: Props) {
  const layout = seoPageToServiceLayout(page, ctaLabel);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.pageName, path: page.slug },
        ])}
      />
      <ServicePatternPage layout={layout} />
    </>
  );
}
