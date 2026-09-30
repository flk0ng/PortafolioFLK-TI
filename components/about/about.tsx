import { SectionHeading } from "@/components/ui/section-heading";
import { SystemPanel } from "@/components/ui/system-panel";
import { WindowSection } from "@/components/ui/window-section";
import { profile } from "@/data/profile";
import type { SystemBlock } from "@/data/types";

const blocks: SystemBlock[] = [
  {
    command: "whoami",
    lines: profile.whoami.map((text) => ({ text })),
  },
  {
    command: "profile",
    lines: profile.profileLines.map((text) => ({ text })),
  },
  {
    command: "current_focus",
    lines: profile.focus.map((text) => ({ text })),
  },
];

export function About() {
  return (
    <WindowSection id="sobre-mi" labelledBy="sobre-mi-heading">
      <SectionHeading
        id="sobre-mi-heading"
        eyebrow="Sobre mí"
        title={profile.name}
        description={profile.statement}
      />
      <div style={{ maxWidth: 720 }}>
        <SystemPanel title={profile.handle} blocks={blocks} />
      </div>
    </WindowSection>
  );
}
