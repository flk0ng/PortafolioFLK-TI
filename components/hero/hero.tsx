import { Group, Stack, Text, Title } from "@mantine/core";

import { AppLinkButton } from "@/components/ui/app-link-button";
import { ResourceLink } from "@/components/ui/resource-link";
import { SystemPanel } from "@/components/ui/system-panel";
import { WindowSection } from "@/components/ui/window-section";
import { profile } from "@/data/profile";
import type { SystemBlock } from "@/data/types";

const blocks: SystemBlock[] = [
  {
    command: "whoami",
    lines: [{ text: profile.role }, { text: "Development / IT / Infrastructure" }],
  },
  {
    command: "status",
    lines: [{ text: profile.status, status: true }],
  },
];

export function Hero() {
  return (
    <WindowSection id="inicio" labelledBy="inicio-heading">
      <div className="hero-grid">
        <Stack gap="lg">
          <p className="eyebrow">{profile.brand}</p>
          <Title order={1} id="inicio-heading" className="hero-title">
            {profile.headline}
          </Title>
          <Text className="hero-summary" c="dimmed">
            {profile.summary}
          </Text>
          <Group className="hero-actions" gap="sm">
            <AppLinkButton href="#proyectos" size="md">
              Ver proyectos
            </AppLinkButton>
            <ResourceLink label="Descargar CV" value={profile.links.cv} kind="file" size="md" />
          </Group>
          <ul className="area-list" aria-label="Áreas principales">
            {profile.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </Stack>
        <SystemPanel title={profile.handle} blocks={blocks} />
      </div>
    </WindowSection>
  );
}
