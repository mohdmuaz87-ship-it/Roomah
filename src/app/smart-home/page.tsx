import type { Metadata } from "next";
import { ServicePatternPage } from "@/components/service/ServicePatternPage";
import { smartHomeServiceLayout } from "../../../content/service-layouts";

export const metadata: Metadata = {
  title: "Smart home",
  description: smartHomeServiceLayout.supporting,
};

export default function SmartHomePage() {
  return <ServicePatternPage layout={smartHomeServiceLayout} />;
}
