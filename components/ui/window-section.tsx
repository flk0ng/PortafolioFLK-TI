import { Container } from "@mantine/core";
import type { ReactNode } from "react";

type WindowSectionProps = {
  id: string;
  labelledBy: string;
  children: ReactNode;
};

export function WindowSection({ id, labelledBy, children }: WindowSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="window-section"
      data-window-section
    >
      <div data-window>
        <Container size={1120} px="md">
          {children}
        </Container>
      </div>
    </section>
  );
}
