import { Container } from "@mantine/core";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/projects/project-detail";
import { site } from "@/data/profile";
import { isPlaceholder } from "@/lib/content";
import { getProjectBySlug, getProjects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const description = isPlaceholder(project.summary)
    ? `${project.name} en el portafolio de ${site.name}.`
    : project.summary;

  return {
    title: project.name,
    description,
    alternates: {
      canonical: `/proyectos/${project.slug}`,
    },
    openGraph: {
      title: project.name,
      description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <Container size={1120} px="md" className="page-document">
      <ProjectDetail project={project} />
    </Container>
  );
}
