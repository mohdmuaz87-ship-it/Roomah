import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import type { SeoPage } from "../../content/seo-pages";

type Props = {
  page: SeoPage;
  /** Optional primary CTA label. */
  ctaLabel?: string;
};

/** Shared day/night marketing layout for SEO service and guide pages. */
export function SeoMarketingPage({ page, ctaLabel = "Start a project" }: Props) {
  const [heroImage, ...gallery] = page.images;
  const isNight = page.surface === "night";
  const crumbName = page.pageName;

  return (
    <div className={isNight ? "bg-night text-glow" : "bg-stone text-ink"}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: crumbName, path: page.slug },
        ])}
      />

      {isNight ? (
        <header className="border-b border-glow-soft/20 bg-night pt-28 pb-12 md:pt-32">
          <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)]">
            <h1 className="font-display text-h1 font-normal leading-[1.05] tracking-[-0.02em] text-glow">
              {page.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-body text-glow-soft">{page.supporting}</p>
          </div>
        </header>
      ) : (
        <PageHero title={page.title} supporting={page.supporting} />
      )}

      {heroImage ? (
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pb-4">
          <div
            className={`media-frame overflow-hidden ${isNight ? "bg-night-2" : "bg-stone-2"}`}
          >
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
            className={
              isNight
                ? "inline-flex min-h-11 items-center justify-center border border-glow bg-glow px-5 text-small text-night transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-glow"
                : "inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink"
            }
          >
            {ctaLabel}
          </Link>
        </div>
      </div>

      <div className={isNight ? "border-t border-glow-soft/20" : "border-t border-stone-2"}>
        <div className="mx-auto grid max-w-[var(--max)] gap-16 px-[var(--gutter)] py-section lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div className="space-y-14">
            {page.sections.map((section) => (
              <section key={section.heading} className="max-w-[62ch]">
                <h2
                  className={`font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em] ${
                    isNight ? "text-glow" : "text-ink"
                  }`}
                >
                  {section.heading}
                </h2>
                <p
                  className={`mt-4 text-body ${isNight ? "text-glow-soft" : "text-ink-soft"}`}
                >
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            {gallery.map((image) => (
              <div
                key={`${image.src}-${image.alt}`}
                className={`media-frame overflow-hidden ${isNight ? "bg-night-2" : "bg-stone-2"}`}
              >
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
        aria-label="Related pages"
        className={isNight ? "border-t border-glow-soft/20 bg-night" : "border-t border-stone-2 bg-stone"}
      >
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-14">
          <p className={`text-small ${isNight ? "text-glow-soft" : "text-ink-soft"}`}>
            Also explore
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {page.relatedLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={
                    isNight
                      ? "text-body text-brass-light hover:text-glow"
                      : "text-body text-brass hover:text-ink"
                  }
                >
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
