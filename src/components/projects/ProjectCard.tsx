import Link from "next/link";
import type { Project } from "../../../content";
import { PlaceholderImage } from "@/components/PlaceholderImage";

export function ProjectCard({ project }: { project: Project }) {
  return (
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
          sizes="(max-width: 640px) 100vw, 50vw"
          className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
        />
      </div>
      <div className="mt-4 space-y-1">
        <h2 className="font-display text-h3 font-normal tracking-[-0.02em] text-ink">
          {project.name}
        </h2>
        <p className="text-small text-ink-soft">
          {project.location} · {project.propertyType} · {project.year}
        </p>
        <p className="text-small text-brass">{project.tags.join(" · ")}</p>
      </div>
    </Link>
  );
}
