import type { Metadata } from "next";
import { SeoMarketingPage } from "@/components/SeoMarketingPage";
import { getSeoPage } from "../../../../content/seo-pages";

const page = getSeoPage("/guides/smart-home-devices");

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
  },
};

export default function Page() {
  return <SeoMarketingPage page={page}
      ctaLabel="Talk to Roomah" />;
}
