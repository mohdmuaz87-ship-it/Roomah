import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { NeedSection } from "@/components/home/NeedSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { home, interiorDesignPage } from "../../../content";

export const metadata: Metadata = {
  title: "Interior design",
};

export default function InteriorDesignPage() {
  const interiorCard = home.need.cards.find((card) => card.id === "interior");

  return (
    <div className="bg-stone text-ink">
      <PageHero title={interiorDesignPage.title} supporting={interiorDesignPage.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-12">
        {interiorCard ? (
          <p className="max-w-[62ch] text-body text-ink-soft">{interiorCard.description}</p>
        ) : null}
        <Link
          href="/contact"
          className="mt-8 inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
        >
          Start a project
        </Link>
      </div>
      <NeedSection />
      <ProcessSection />
    </div>
  );
}
