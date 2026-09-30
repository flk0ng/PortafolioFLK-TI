import { Container, Stack, Text } from "@mantine/core";
import type { Metadata } from "next";
import Link from "next/link";

import { ResourceGrid } from "@/components/resources/resource-grid";
import { resources } from "@/data/resources";
import { site } from "@/data/profile";

export const metadata: Metadata = {
  title: "Recursos externos",
  description: `Herramientas y referencias externas del portafolio de ${site.name}.`,
  alternates: {
    canonical: "/recursos",
  },
};

export default function ResourcesPage() {
  return (
    <Container size={1120} px="md" className="page-document">
      <Stack gap="xl">
        <div>
          <Link href="/#recursos" className="nav-link">
            ← Volver al inicio
          </Link>
          <h1
            className="section-title"
            style={{ marginTop: "1rem", fontSize: "clamp(2rem, 4vw, 2.75rem)" }}
          >
            Recursos externos
          </h1>
          <Text c="dimmed" mt="sm" maw="62ch" lh={1.65}>
            Catálogo completo de herramientas de diseño, desarrollo, utilidades y diagramas.
          </Text>
        </div>
        <ResourceGrid resources={resources} />
      </Stack>
    </Container>
  );
}
