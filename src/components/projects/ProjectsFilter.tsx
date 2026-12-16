"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectTag } from "../../../content";
import { ProjectCard } from "./ProjectCard";

type Props = {
  projects: Project[];
};

const ALL = "All";

export function ProjectsFilter({ projects }: Props) {
  const propertyTypes = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.propertyType))).sort()],
    [projects],
  );
  const services = useMemo(() => {
    const tags = new Set<string>();
    for (const project of projects) {
      for (const tag of project.tags) tags.add(tag);
    }
    return [ALL, ...Array.from(tags).sort()];
  }, [projects]);
  const locations = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.location))).sort()],
    [projects],
  );

  const [propertyType, setPropertyType] = useState(ALL);
  const [service, setService] = useState(ALL);
  const [location, setLocation] = useState(ALL);

  const filtered = projects.filter((project) => {
    if (propertyType !== ALL && project.propertyType !== propertyType) return false;
    if (service !== ALL && !project.tags.includes(service as ProjectTag)) return false;
    if (location !== ALL && project.location !== location) return false;
    return true;
  });

  return (
    <div>
      <form
        className="grid gap-4 border-b border-stone-2 pb-8 sm:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-small text-ink">
          <span className="mb-2 block text-ink-soft">Property type</span>
          <select
            className="min-h-11 w-full border border-stone-2 bg-stone px-3 text-body text-ink"
            value={propertyType}
            onChange={(event) => setPropertyType(event.target.value)}
          >
            {propertyTypes.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-small text-ink">
          <span className="mb-2 block text-ink-soft">Service</span>
          <select
            className="min-h-11 w-full border border-stone-2 bg-stone px-3 text-body text-ink"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            {services.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-small text-ink">
          <span className="mb-2 block text-ink-soft">Location</span>
          <select
            className="min-h-11 w-full border border-stone-2 bg-stone px-3 text-body text-ink"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          >
            {locations.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </form>

      <p className="mt-6 text-small text-ink-soft" aria-live="polite">
        {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-8 max-w-[62ch] text-body text-ink-soft">
          [EMPTY] No placeholder projects match these filters.
        </p>
      ) : (
        <ul className="mt-8 grid gap-10 sm:grid-cols-2">
          {filtered.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
