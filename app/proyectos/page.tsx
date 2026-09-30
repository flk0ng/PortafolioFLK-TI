import { Container, Stack, Text } from "@mantine/core";
import type { Metadata } from "next";
import Link from "next/link";

import { ProjectGrid } from "@/components/projects/project-grid";
import { site } from "@/data/profile";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Proyectos",
  description: `Proyectos de ${site.name}. Desarrollo de aplicaciones, infraestructura TI y soluciones tecnológicas.`,
  alternates: {
    canonical: "/proyectos",
  },
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <Container size={1120} px="md" className="page-document">
      <Stack gap="xl">
        <div>
          <Link href="/#proyectos" className="nav-link">
            ← Volver al inicio
          </Link>
          <h1 className="section-title" style={{ marginTop: "1rem", fontSize: "clamp(2rem, 4vw, 2.75rem)" }}>
            Proyectos
          </h1>
          <Text c="dimmed" mt="sm" maw="62ch" lh={1.65}>
            Índice de fichas. Cada proyecto abre su propia vista con problema, solución, arquitectura
            y despliegue.
          </Text>
        </div>
        <ProjectGrid projects={projects} />
      </Stack>
    </Container>
  );
}
