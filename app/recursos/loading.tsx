import { Container, Loader, SimpleGrid, Skeleton, Stack } from "@mantine/core";

export default function ResourcesLoading() {
  return (
    <Container size={1120} px="md" className="page-document">
      <Stack gap="lg">
        <Loader size="sm" aria-label="Cargando recursos" />
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} height={168} radius="md" />
          ))}
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
