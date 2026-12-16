import Link from "next/link";
import { getSeoPage } from "../../../content/seo-pages";

/** Quiet day-surface band: CSV workplace H2 + internal links from home SEO row. */
export function HomeExploreSection() {
  const homeSeo = getSeoPage("/");
  const workplace = homeSeo.sections[3];

  return (
    <section className="border-t border-stone-2 bg-stone text-ink" aria-labelledby="explore-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        {workplace ? (
          <>
            <h2
              id="explore-heading"
              className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
            >
              {workplace.heading}
            </h2>
            <p className="mt-4 max-w-[62ch] text-body text-ink-soft">{workplace.body}</p>
          </>
        ) : null}

        <p className="mt-10 text-small text-ink-soft">Explore Roomah services</p>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {homeSeo.relatedLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-body text-brass hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/home-lift" className="text-body text-brass hover:text-ink">
              Home lift
            </Link>
          </li>
          <li>
            <Link href="/guides/smart-home-devices" className="text-body text-brass hover:text-ink">
              Smart home guides
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
