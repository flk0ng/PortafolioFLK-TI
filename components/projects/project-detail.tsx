import { Badge, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";

import { FlowDiagram } from "@/components/projects/flow-diagram";
import { ProjectMedia } from "@/components/projects/project-media";
import { ResourceLink } from "@/components/ui/resource-link";
import { TokenText } from "@/components/ui/token-text";
import type { Project } from "@/data/types";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <Stack gap="xl">
      <div>
        <Link href="/#proyectos" className="nav-link">
          ← Volver a proyectos
        </Link>
      </div>

      <div className="detail-hero">
        <Stack gap="sm">
          <Group gap="sm">
            {project.placeholder ? (
              <Badge variant="outline" color="coffee">
                Pendiente
              </Badge>
            ) : null}
            <Badge variant="outline" color="coffee">
              <TokenText value={project.category} />
            </Badge>
            <Text size="sm" c="dimmed">
              <TokenText value={project.year} />
            </Text>
          </Group>
          <Title order={1}>
            <TokenText value={project.name} />
          </Title>
          <Text c="dimmed" maw="62ch" lh={1.65}>
            <TokenText value={project.summary} />
          </Text>
        </Stack>
        <ProjectMedia project={project} />
      </div>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        <Stack gap="xs">
          <Title order={2} size="h3">
            Problema
          </Title>
          <Text lh={1.65}>
            <TokenText value={project.problem} />
          </Text>
        </Stack>
        <Stack gap="xs">
          <Title order={2} size="h3">
            Solución
          </Title>
          <Text lh={1.65}>
            <TokenText value={project.solution} />
          </Text>
        </Stack>
      </SimpleGrid>

      <Stack gap="xs">
        <Title order={2} size="h3">
          Características
        </Title>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>
              <TokenText value={feature} />
            </li>
          ))}
        </ul>
      </Stack>

      <Stack gap="xs">
        <Title order={2} size="h3">
          Tecnologías
        </Title>
        <Group gap={6}>
          {project.technologies.map((technology) => (
            <Badge key={technology}>
              <TokenText value={technology} />
            </Badge>
          ))}
        </Group>
      </Stack>

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
        <Stack gap="sm">
          <Title order={2} size="h3">
            Arquitectura
          </Title>
          <FlowDiagram steps={project.architecture} label="Arquitectura" />
        </Stack>
        <Stack gap="sm">
          <Title order={2} size="h3">
            Despliegue
          </Title>
          <FlowDiagram steps={project.deployment} label="Despliegue" />
        </Stack>
      </SimpleGrid>

      <Group gap="sm">
        <ResourceLink label="GitHub" value={project.github} variant="default" />
        <ResourceLink label="Demo" value={project.demo} variant="filled" />
      </Group>
    </Stack>
  );
}
