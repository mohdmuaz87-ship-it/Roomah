import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { aboutPage, site } from "../../../content";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="bg-stone text-ink">
      <PageHero title={aboutPage.title} supporting={aboutPage.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <div className="max-w-[62ch] space-y-5 text-body text-ink-soft">
          {aboutPage.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="mt-12 grid gap-6 text-small sm:grid-cols-2">
          <div>
            <dt className="text-ink">SSM</dt>
            <dd className="mt-1 text-ink-soft">{site.footer.ssm}</dd>
          </div>
          <div>
            <dt className="text-ink">Address</dt>
            <dd className="mt-1 whitespace-pre-line text-ink-soft">
              {site.footer.addressLines.join("\n")}
            </dd>
          </div>
          <div>
            <dt className="text-ink">Phone</dt>
            <dd className="mt-1 text-ink-soft">{site.footer.phone}</dd>
          </div>
          <div>
            <dt className="text-ink">Service areas</dt>
            <dd className="mt-1 text-ink-soft">{site.footer.serviceAreas.join(" · ")}</dd>
          </div>
        </dl>
        <Link
          href="/contact"
          className="mt-10 inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
        >
          Start a project
        </Link>
      </div>
    </div>
  );
}
