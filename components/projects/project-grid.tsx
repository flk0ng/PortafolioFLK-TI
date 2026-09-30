import { SimpleGrid } from "@mantine/core";

import { ProjectCard } from "@/components/projects/project-card";
import type { Project } from "@/data/types";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </SimpleGrid>
  );
}
