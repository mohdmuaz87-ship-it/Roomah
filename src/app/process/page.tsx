import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProcessSection } from "@/components/home/ProcessSection";
import { processPage } from "../../../content";

export const metadata: Metadata = {
  title: "Process",
};

export default function ProcessPage() {
  return (
    <div className="bg-stone text-ink">
      <PageHero title={processPage.title} supporting={processPage.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pb-4">
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center text-small text-brass hover:text-ink"
        >
          Start a project
        </Link>
      </div>
      <ProcessSection showIntro={false} />
    </div>
  );
}
