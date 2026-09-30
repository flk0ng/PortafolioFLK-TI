import Link from "next/link";

import { ProjectGrid } from "@/components/projects/project-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { WindowSection } from "@/components/ui/window-section";
import { getProjects } from "@/lib/projects";

export function ProjectsSection() {
  const projects = getProjects();

  return (
    <WindowSection id="proyectos" labelledBy="proyectos-heading">
      <SectionHeading
        id="proyectos-heading"
        eyebrow="Proyectos"
        title="Soluciones"
        description="Trabajo orientado a problemas reales. Los campos entre corchetes están listos para reemplazarse con información del proyecto."
      />
      <ProjectGrid projects={projects} />
      <Link href="/proyectos" className="index-link">
        Índice de proyectos
      </Link>
    </WindowSection>
  );
}
