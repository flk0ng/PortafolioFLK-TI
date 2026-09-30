import { Paper, Stack, Text } from "@mantine/core";

import { TokenText } from "@/components/ui/token-text";

export function FlowDiagram({ steps, label }: { steps: string[]; label: string }) {
  return (
    <Stack gap={0} role="list" aria-label={label}>
      {steps.map((step, index) => (
        <div key={`${label}-${step}-${index}`} role="listitem">
          <Paper withBorder radius="sm" px="md" py="sm" ta="center" shadow="none">
            <Text size="sm" fw={500}>
              <TokenText value={step} />
            </Text>
          </Paper>
          {index < steps.length - 1 ? (
            <div className="flow-arrow" aria-hidden="true">
              ↓
            </div>
          ) : null}
        </div>
      ))}
    </Stack>
  );
}
