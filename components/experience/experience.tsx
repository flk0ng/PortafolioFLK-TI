import { Stack, Text, Timeline, TimelineItem } from "@mantine/core";

import { SectionHeading } from "@/components/ui/section-heading";
import { WindowSection } from "@/components/ui/window-section";
import { experience } from "@/data/experience";

export function Experience() {
  const lastIndex = experience.length - 1;

  return (
    <WindowSection id="experiencia" labelledBy="experiencia-heading">
      <SectionHeading
        id="experiencia-heading"
        eyebrow="Experiencia"
        title="Línea de tiempo"
        description="Recorrido entre soporte, infraestructura y desarrollo de aplicaciones."
      />
      <Timeline active={lastIndex} bulletSize={16} lineWidth={2} maw={560}>
        {experience.map((entry, index) => (
          <TimelineItem
            key={entry.period}
            title={entry.period}
            bullet={
              index === lastIndex ? <span className="status-dot" aria-hidden="true" /> : undefined
            }
          >
            <div className="rise-in">
              <Stack gap={6}>
                {entry.items.map((item) => (
                  <Text key={item} size="sm" lh={1.55}>
                    {item}
                  </Text>
                ))}
              </Stack>
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </WindowSection>
  );
}
