import { Card, SimpleGrid, Stack, Text, Title } from "@mantine/core";

import { SectionHeading } from "@/components/ui/section-heading";
import { WindowSection } from "@/components/ui/window-section";
import { capabilities } from "@/data/capabilities";

export function Capabilities() {
  return (
    <WindowSection id="capacidades" labelledBy="capacidades-heading">
      <SectionHeading
        id="capacidades-heading"
        eyebrow="Capacidades"
        title="Qué resuelvo"
        description="Desarrollo, servicios, infraestructura y soporte. El foco es el problema, no un único rol."
      />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        {capabilities.map((capability) => (
          <Card key={capability.id} h="100%">
            <Stack gap="xs">
              <p className="eyebrow">{capability.title}</p>
              <Title order={3}>{capability.summary}</Title>
            </Stack>
            <div className="capability-list">
              {capability.items.map((item) => (
                <Text key={item} className="capability-item">
                  {item}
                </Text>
              ))}
            </div>
          </Card>
        ))}
      </SimpleGrid>
    </WindowSection>
  );
}
