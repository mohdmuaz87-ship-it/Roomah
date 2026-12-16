import type { Metadata } from "next";
import { ServicePatternPage } from "@/components/service/ServicePatternPage";
import { interiorServiceLayout } from "../../../content/service-layouts";

export const metadata: Metadata = {
  title: "Interior design",
  description: interiorServiceLayout.supporting,
};

export default function InteriorDesignPage() {
  return <ServicePatternPage layout={interiorServiceLayout} />;
}
