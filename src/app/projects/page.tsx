import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsFilter } from "@/components/projects/ProjectsFilter";
import { projects, projectsPage, site } from "../../../content";

export const metadata: Metadata = {
  title: "Projects",
  description: `Placeholder projects for ${site.brand}.`,
};

export default function ProjectsPage() {
  return (
    <div className="bg-stone text-ink">
      <PageHero title={projectsPage.title} supporting={projectsPage.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <ProjectsFilter projects={projects} />
      </div>
    </div>
  );
}
