import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { breadcrumbJsonLd } from "@/lib/seo";
import { projects, site } from "../../../../content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.name,
    description: project.brief,
  };
}

async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index]!;
  const next = projects[(index + 1) % projects.length]!;

  return (
    <article className="bg-stone text-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] pt-28 pb-section md:pt-32">
        <p className="text-small text-ink-soft">
          <Link href="/projects" className="text-brass hover:text-ink">
            Projects
          </Link>
          {" / "}
          {project.name}
        </p>

        <div className="media-frame mt-6 bg-stone-2">
          <PlaceholderImage
            src={project.cover.src}
            alt={project.cover.alt}
            width={2000}
            height={1250}
            priority
            sizes="100vw"
            className="aspect-[16/10] h-auto w-full object-cover"
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <h1 className="font-display text-h1 font-normal leading-[1.05] tracking-[-0.02em]">
              {project.name}
            </h1>
            <p className="mt-3 text-small text-ink-soft">
              {project.location} · {project.propertyType} · {project.year}
            </p>
            <p className="mt-2 text-small text-brass">{project.tags.join(" · ")}</p>
            <p className="mt-6 max-w-[62ch] text-body text-ink-soft">{project.brief}</p>
          </div>

          <div>
            <h2 className="font-display text-h3 font-normal tracking-[-0.02em]">Floor plan</h2>
            <div className="media-frame mt-4 bg-stone-2">
              <PlaceholderImage
                src={project.floorPlan.src}
                alt={project.floorPlan.alt}
                width={1600}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mt-16" aria-labelledby="gallery-heading">
          <h2
            id="gallery-heading"
            className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
          >
            Gallery
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {project.gallery.map((image) => (
              <li key={image.src} className="media-frame bg-stone-2">
                <PlaceholderImage
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-[var(--ease)] hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="scenes-heading">
          <h2
            id="scenes-heading"
            className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
          >
            What the home does
          </h2>
          <ul className="mt-8 space-y-0 border-t border-stone-2">
            {project.homeScenes.map((scene) => (
              <li key={scene} className="border-b border-stone-2 py-5 text-body text-ink-soft">
                {scene}
              </li>
            ))}
          </ul>
        </section>

        <nav
          className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-stone-2 pt-8"
          aria-label="Next project"
        >
          <p className="text-small text-ink-soft">Next project</p>
          <Link
            href={`/projects/${next.slug}`}
            className="font-display text-h3 tracking-[-0.02em] text-brass hover:text-ink"
          >
            {next.name} →
          </Link>
        </nav>

        <p className="mt-6 text-small text-ink-soft">
          {site.brand} · placeholder project detail
        </p>
      </div>
    </article>
  );
}

export default function ProjectDetailPage(props: Props) {
  return (
    <Suspense fallback={<div className="bg-stone pt-28 text-ink">Loading project…</div>}>
      <ProjectDetail {...props} />
    </Suspense>
  );
}
