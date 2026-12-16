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
