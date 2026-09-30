import { Badge, Card, Group, Stack, Text, Title } from "@mantine/core";

import { ProjectMedia } from "@/components/projects/project-media";
import { AppLinkButton } from "@/components/ui/app-link-button";
import { LinkSpinner } from "@/components/ui/link-spinner";
import { ResourceLink } from "@/components/ui/resource-link";
import { TokenText } from "@/components/ui/token-text";
import { resolveHref } from "@/lib/content";
import type { Project } from "@/data/types";

export function ProjectCard({ project }: { project: Project }) {
  const github = resolveHref(project.github);

  return (
    <Card component="article" padding={0} className="project-card">
      <ProjectMedia project={project} />
      <Stack gap="sm" p="lg">
        <Group justify="space-between" align="flex-start" gap="sm">
          <Title order={3}>
            <TokenText value={project.name} />
          </Title>
          <Stack gap={6} align="flex-end">
            {project.placeholder ? (
              <Badge variant="outline" color="coffee">
                Pendiente
              </Badge>
            ) : null}
            <Badge variant="outline">
              <TokenText value={project.category} />
            </Badge>
          </Stack>
        </Group>
        <Text c="dimmed" size="sm" lh={1.6}>
          <TokenText value={project.summary} />
        </Text>
        <Group gap={6}>
          {project.technologies.map((technology) => (
            <Badge key={technology} className="tech-badge">
              <TokenText value={technology} />
            </Badge>
          ))}
        </Group>
        <Group gap="xs" mt="xs">
          <AppLinkButton href={`/proyectos/${project.slug}`} rightSection={<LinkSpinner />}>
            Ver proyecto
          </AppLinkButton>
          {github ? (
            <ResourceLink label="GitHub" value={project.github} variant="subtle" />
          ) : null}
        </Group>
      </Stack>
    </Card>
  );
}
