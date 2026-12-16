import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { homeLiftPage } from "../../../content";

export const metadata: Metadata = {
  title: { absolute: homeLiftPage.metaTitle },
  description: homeLiftPage.metaDescription,
  openGraph: {
    title: homeLiftPage.metaTitle,
    description: homeLiftPage.metaDescription,
  },
};

export default function HomeLiftPage() {
  const [heroImage, ...gallery] = homeLiftPage.images;

  return (
    <div className="bg-stone text-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Home lift", path: "/home-lift" },
        ])}
      />
      <PageHero title={homeLiftPage.title} supporting={homeLiftPage.supporting} />

      {heroImage ? (
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pb-4">
          <div className="media-frame overflow-hidden bg-stone-2">
            <PlaceholderImage
              src={heroImage.src}
              alt={heroImage.alt}
              width={1600}
              height={1000}
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="aspect-[16/10] h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-12 md:py-16">
        <div className="flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
          >
            Discuss a home lift
          </Link>
          <Link
            href="/smart-home"
            className="inline-flex min-h-11 items-center justify-center border border-stone-2 px-5 text-small text-ink transition-colors duration-300 ease-[var(--ease)] hover:border-ink"
          >
            Smart home
          </Link>
        </div>
      </div>

      <div className="border-t border-stone-2">
        <div className="mx-auto grid max-w-[var(--max)] gap-16 px-[var(--gutter)] py-section lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div className="space-y-14">
            {homeLiftPage.sections.map((section) => (
              <section key={section.heading} className="max-w-[62ch]">
                <h2 className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em] text-ink">
                  {section.heading}
                </h2>
                <p className="mt-4 text-body text-ink-soft">{section.body}</p>
              </section>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            {gallery.map((image) => (
              <div key={image.src} className="media-frame overflow-hidden bg-stone-2">
                <PlaceholderImage
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              </div>
            ))}
          </aside>
        </div>
      </div>

      <nav
        aria-label="Related services"
        className="border-t border-stone-2 bg-stone"
      >
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-14">
          <p className="text-small text-ink-soft">Also explore</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {homeLiftPage.relatedLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-body text-brass hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
