import { Container, Group, Stack, Text } from "@mantine/core";

import { ResourceLink } from "@/components/ui/resource-link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container size={1120} px="md">
        <span className="coffee-rule" aria-hidden="true" />
        <Group justify="space-between" align="flex-start" gap="lg">
          <Stack gap={4}>
            <Text fw={600} style={{ letterSpacing: "0.12em" }} size="sm">
              {profile.brand}
            </Text>
            <Text size="sm" c="dimmed">
              {profile.footerLine}
            </Text>
          </Stack>
          <Group gap="xs">
            <ResourceLink label="GitHub" value={profile.links.github} variant="subtle" />
            <ResourceLink label="LinkedIn" value={profile.links.linkedin} variant="subtle" />
            <ResourceLink label="CV" value={profile.links.cv} kind="file" variant="subtle" />
          </Group>
        </Group>
        <Text size="xs" c="dimmed" mt="lg">
          {profile.copyright}
        </Text>
      </Container>
    </footer>
  );
}
