import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import {
  ClosingCtaSection,
  FaqSection,
  NeedSection,
  PricingSection,
  ProcessSection,
  ProjectsSection,
  ProofSection,
  SmartHomeSection,
} from "@/components/home";
import { site } from "../../content";

export const metadata: Metadata = {
  title: {
    absolute: `${site.brand} · Homes designed around how you live`,
  },
  description:
    "Interior design and smart home, planned together for Malaysia. Placeholder content only.",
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
      <FaqSection />
      <ClosingCtaSection />
    </>
  );
}
