import { Card, Skeleton, Stack } from "@mantine/core";

export function ProjectCardSkeleton() {
  return (
    <Card padding={0}>
      <Skeleton height={220} radius={0} />
      <Stack gap="sm" p="lg">
        <Skeleton height={22} width="55%" />
        <Skeleton height={14} width="90%" />
        <Skeleton height={14} width="70%" />
        <GroupSkeleton />
      </Stack>
    </Card>
  );
}

function GroupSkeleton() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Skeleton height={22} width={72} />
      <Skeleton height={22} width={64} />
      <Skeleton height={22} width={80} />
    </div>
  );
}
