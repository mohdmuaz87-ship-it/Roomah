import Link from "next/link";
import { home, projects } from "../../../content";
import { PlaceholderImage } from "@/components/PlaceholderImage";

const SPAN_CLASSES = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-8",
] as const;

export function ProjectsSection() {
  const { projects: section } = home;
  const featured = section.featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <section className="bg-stone text-ink" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <h2
          id="projects-heading"
          className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          {section.heading}
        </h2>
        <p className="mt-4 max-w-[62ch] text-body text-ink-soft">{section.supporting}</p>

        <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
          {featured.map((project, index) => (
            <li
              key={project.slug}
              className={`min-w-0 ${SPAN_CLASSES[index] ?? "md:col-span-6"}`}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block focus-visible:outline-offset-4"
              >
                <div className="media-frame bg-stone-2">
                  <PlaceholderImage
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={2000}
                    height={1250}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
                  />
                </div>
                <div className="mt-4 space-y-1">
                  <h3 className="font-display text-h3 font-normal tracking-[-0.02em]">
                    {project.name}
                  </h3>
                  <p className="text-small text-ink-soft">
                    {project.location} · {project.propertyType} · {project.year}
                  </p>
                  <p className="text-small text-brass">{project.tags.join(" · ")}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
