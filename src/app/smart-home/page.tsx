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
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
        >
          Start a project
        </Link>
      </div>
      <SmartHomeSection showIntro={false} />
    </div>
  );
}
