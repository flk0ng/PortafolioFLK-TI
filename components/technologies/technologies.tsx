import { Badge, Card, Group, SimpleGrid, Title } from "@mantine/core";

import { SectionHeading } from "@/components/ui/section-heading";
import { WindowSection } from "@/components/ui/window-section";
import { technologies } from "@/data/technologies";

export function Technologies() {
  return (
    <WindowSection id="tecnologias" labelledBy="tecnologias-heading">
      <SectionHeading
        id="tecnologias-heading"
        eyebrow="Tecnologías"
        title="Stack de trabajo"
        description="Herramientas agrupadas por área. Sin porcentajes arbitrarios."
      />
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {technologies.map((group) => (
          <Card key={group.id} h="100%">
            <Title order={3} mb="md">
              {group.title}
            </Title>
            <Group gap={6}>
              {group.items.map((item) => (
                <Badge key={item} className="tech-badge" color={group.id === "enterprise" ? "coffee" : undefined}>
                  {item}
                </Badge>
              ))}
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </WindowSection>
  );
}
