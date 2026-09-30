import { Group, Text } from "@mantine/core";

import { ResourceLink } from "@/components/ui/resource-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { WindowSection } from "@/components/ui/window-section";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <WindowSection id="contacto" labelledBy="contacto-heading">
      <SectionHeading id="contacto-heading" eyebrow="Contacto" title="¿Trabajamos juntos?" />
      <Text c="dimmed" maw="46ch" lh={1.7} mb="xl">
        Si quieres conocer más sobre mis proyectos, experiencia o conocimientos técnicos, puedes
        encontrarme en:
      </Text>
      <Group gap="sm">
        <ResourceLink label="GitHub" value={profile.links.github} variant="default" size="md" />
        <ResourceLink label="LinkedIn" value={profile.links.linkedin} variant="default" size="md" />
        <ResourceLink label="Email" value={profile.links.email} kind="email" variant="default" size="md" />
        <ResourceLink label="Descargar CV" value={profile.links.cv} kind="file" variant="filled" size="md" />
      </Group>
    </WindowSection>
  );
}
