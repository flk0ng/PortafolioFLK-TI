import { Badge, Card, SimpleGrid, Text, Title } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";

import type { ExternalResource } from "@/data/types";

export function ResourceCard({ resource }: { resource: ExternalResource }) {
  const host = new URL(resource.href).host.replace(/^www\./, "");

  return (
    <Card
      component="a"
      href={resource.href}
      target="_blank"
      rel="noreferrer"
      className="resource-card"
      h="100%"
    >
      <div className="resource-card-top">
        <Badge variant="outline" color="coffee">
          {resource.category}
        </Badge>
        <IconArrowUpRight size={16} stroke={1.6} aria-hidden="true" />
      </div>
      <Title order={3} mt="md">
        {resource.name}
      </Title>
      <Text c="dimmed" size="sm" lh={1.6} mt="xs">
        {resource.description}
      </Text>
      <Text className="resource-host" size="xs" mt="md">
        {host}
      </Text>
    </Card>
  );
}

export function ResourceGrid({ resources }: { resources: ExternalResource[] }) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} />
      ))}
    </SimpleGrid>
  );
}
