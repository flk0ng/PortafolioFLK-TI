import { Container, Loader, Skeleton, Stack } from "@mantine/core";

export default function ProjectLoading() {
  return (
    <Container size={1120} px="md" className="page-document">
      <Stack gap="lg">
        <Loader size="sm" aria-label="Cargando proyecto" />
        <Skeleton height={16} width={180} />
        <Skeleton height={42} width="58%" />
        <Skeleton height={16} width="80%" />
        <Skeleton height={360} radius="md" />
        <Skeleton height={96} radius="md" />
        <Skeleton height={140} radius="md" />
      </Stack>
    </Container>
  );
}
