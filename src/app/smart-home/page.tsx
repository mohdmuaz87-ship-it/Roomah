import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SmartHomeSection } from "@/components/home/SmartHomeSection";
import { smartHomePage } from "../../../content";

export const metadata: Metadata = {
  title: "Smart home",
};

export default function SmartHomePage() {
  return (
    <div className="bg-stone text-ink">
      <PageHero title={smartHomePage.title} supporting={smartHomePage.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pb-4 pt-2">
        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
          >
            Start a project
          </Link>
          <Link
            href="/home-lift"
            className="inline-flex min-h-11 items-center justify-center border border-stone-2 px-5 text-small text-ink transition-colors duration-300 ease-[var(--ease)] hover:border-ink"
          >
            Home lift
          </Link>
        </div>
      </div>
      <SmartHomeSection showIntro={false} />
      <nav
        aria-label="Related services"
        className="border-t border-stone-2 bg-stone"
      >
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-14">
          <p className="max-w-[62ch] text-body text-ink-soft">
            Planning a multi-level home? A lift can sit alongside smart access and
            lighting — Roomah coordinates both with your interiors.
          </p>
          <Link href="/home-lift" className="mt-4 inline-block text-brass hover:text-ink">
            Explore home lifts
          </Link>
        </div>
      </nav>
    </div>
  );
}
