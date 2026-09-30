import { Container, Stack, Text, Title } from "@mantine/core";

import { AppLinkButton } from "@/components/ui/app-link-button";

export default function NotFound() {
  return (
    <Container size={720} px="md" className="page-document">
      <Stack gap="md">
        <p className="eyebrow">404</p>
        <Title order={1}>Página no encontrada</Title>
        <Text c="dimmed" maw="48ch">
          La ruta no existe o el proyecto todavía no está publicado.
        </Text>
        <AppLinkButton href="/" w="fit-content">
          Volver al inicio
        </AppLinkButton>
      </Stack>
    </Container>
  );
}
