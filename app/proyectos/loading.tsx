import { Container, Loader, SimpleGrid, Stack } from "@mantine/core";

import { ProjectCardSkeleton } from "@/components/projects/project-card-skeleton";

export default function ProjectsLoading() {
  return (
    <Container size={1120} px="md" className="page-document">
      <Stack gap="lg">
        <Loader size="sm" aria-label="Cargando proyectos" />
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
