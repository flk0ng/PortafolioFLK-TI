import { Stack, Text, Title } from "@mantine/core";

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Stack gap="xs" mb="xl" maw={680}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Title order={2} id={id} className="section-title">
        {title}
      </Title>
      {description ? (
        <Text c="dimmed" maw="62ch" lh={1.65}>
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}
