import Link from "next/link";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { projects } from "../../../content";
import type { ServiceLayoutContent } from "../../../content/service-layouts";

type Props = {
  layout: ServiceLayoutContent;
};

/**
 * Service page structure inspired by modern strategy/service marketing pages
 * (category strip → expertise grid → soft band → combined services → stories).
 * Visual language is Roomah only — stone/night, Newsreader, Instrument Sans, brass.
 */
export function ServicePatternPage({ layout }: Props) {
  const isNight = layout.surface === "night";
  const stories = layout.storySlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  const shell = isNight ? "bg-night text-glow" : "bg-stone text-ink";
  const soft = isNight ? "text-glow-soft" : "text-ink-soft";
  const border = isNight ? "border-glow-soft/25" : "border-stone-2";
  const panel = isNight ? "bg-night-2" : "bg-stone-2";
  const brass = isNight ? "text-brass-light hover:text-glow" : "text-brass hover:text-ink";
  const ctaClass = isNight
    ? "inline-flex min-h-11 items-center justify-center border border-glow bg-glow px-5 text-small text-night transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-glow"
    : "inline-flex min-h-11 items-center justify-center border border-ink bg-ink px-5 text-small text-stone transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-ink";

  return (
    <div className={shell}>
      {/* 1. Strong hero */}
      <header className="relative min-h-[70svh] overflow-hidden pt-20 md:min-h-[78svh] md:pt-24">
        <div className="absolute inset-0">
          <PlaceholderImage
            src={layout.heroImage.src}
            alt={layout.heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className={
              isNight ? "absolute inset-0 bg-night/70" : "absolute inset-0 bg-stone/75"
            }
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto flex min-h-[70svh] max-w-[var(--max)] flex-col justify-end px-[var(--gutter)] pb-14 md:min-h-[78svh] md:pb-20">
          <h1 className="max-w-[22ch] font-display text-h1 font-normal leading-[1.05] tracking-[-0.02em] md:max-w-[28ch]">
            {layout.title}
          </h1>
          <p className={`mt-5 max-w-[48ch] text-body ${isNight ? "text-glow" : "text-ink"}`}>
            {layout.supporting}
          </p>
          <div className="mt-8">
            <Link href={layout.cta.href} className={ctaClass}>
              {layout.cta.label}
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Horizontal category strip */}
      <nav
        aria-label="Related services"
        className={`sticky top-16 z-30 border-b ${border} ${isNight ? "bg-night" : "bg-stone"} md:top-20`}
      >
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)]">
          <ul className="flex gap-1 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {layout.categories.map((item) => {
              const activeHref = layout.activeCategoryHref ?? layout.slug;
              const active = item.href === activeHref;
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center px-4 text-small transition-colors duration-300 ease-[var(--ease)] ${
                      active
                        ? isNight
                          ? "border-b-2 border-brass-light text-glow"
                          : "border-b-2 border-brass text-ink"
                        : soft + " hover:" + (isNight ? "text-glow" : "text-ink")
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* 3. Expertise grid */}
      <section className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section" aria-labelledby="expertise-heading">
        <h2
          id="expertise-heading"
          className="max-w-[20ch] font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          {layout.expertiseHeading}
        </h2>
        <ul className="mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {layout.topics.map((topic) => (
            <li key={topic.title} className={`border-t ${border} py-8 pr-6 sm:pr-10`}>
              <h3 className="font-display text-h3 font-normal tracking-[-0.02em]">{topic.title}</h3>
              <p className={`mt-3 max-w-[36ch] text-small ${soft}`}>{topic.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Soft band — no invented stats */}
      <aside className={`border-y ${border} ${panel}`}>
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-14 md:py-20">
          <p className="max-w-[52ch] font-display text-h3 font-normal leading-[1.25] tracking-[-0.02em]">
            {layout.softBand}
          </p>
        </div>
      </aside>

      {/* 5. Holistic / combined services */}
      <section
        className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section"
        aria-labelledby="holistic-heading"
      >
        <h2
          id="holistic-heading"
          className="max-w-[28ch] font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          {layout.holisticHeading}
        </h2>
        <p className={`mt-5 max-w-[54ch] text-body ${soft}`}>{layout.holisticSupporting}</p>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {layout.holisticLinks.map((item) => (
            <li key={item.href} className={`border-t ${border} pt-6`}>
              <Link href={item.href} className={`font-display text-h3 tracking-[-0.02em] ${brass}`}>
                {item.label}
              </Link>
              <p className={`mt-3 max-w-[36ch] text-small ${soft}`}>{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Related project stories */}
      <section
        className={`border-t ${border} ${panel}`}
        aria-labelledby="stories-heading"
      >
        <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="stories-heading"
              className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
            >
              {layout.storiesHeading}
            </h2>
            <Link href="/projects" className={`text-small ${brass}`}>
              All projects
            </Link>
          </div>

          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {stories.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block focus-visible:outline-offset-4"
                >
                  <div className={`media-frame overflow-hidden ${isNight ? "bg-night" : "bg-stone"}`}>
                    <PlaceholderImage
                      src={project.cover.src}
                      alt={project.cover.alt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <p className={`mt-4 text-small uppercase tracking-[0.08em] ${soft}`}>
                    Project story
                  </p>
                  <h3 className="mt-2 font-display text-h3 font-normal tracking-[-0.02em]">
                    {project.name}
                  </h3>
                  <p className={`mt-2 max-w-[36ch] text-small ${soft}`}>
                    {project.propertyType} · {project.location}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
