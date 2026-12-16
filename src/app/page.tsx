import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import {
  ClosingCtaSection,
  FaqSection,
  HomeExploreSection,
  NeedSection,
  PricingSection,
  ProcessSection,
  ProjectsSection,
  ProofSection,
  SmartHomeSection,
} from "@/components/home";
import { getSeoPage } from "../../content/seo-pages";

const homeSeo = getSeoPage("/");

export const metadata: Metadata = {
  title: {
    absolute: homeSeo.metaTitle,
  },
  description: homeSeo.metaDescription,
  openGraph: {
    title: homeSeo.metaTitle,
    description: homeSeo.metaDescription,
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <NeedSection />
      <ProjectsSection />
      <SmartHomeSection />
      <ProcessSection />
      <PricingSection />
      <ProofSection />
      <HomeExploreSection />
      <FaqSection />
      <ClosingCtaSection />
    </>
  );
}
