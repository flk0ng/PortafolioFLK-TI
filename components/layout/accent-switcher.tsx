"use client";

import { Group, Tooltip } from "@mantine/core";
import type { CSSProperties } from "react";

import { useAccent } from "@/components/providers/app-providers";
import { accentIds, accents } from "@/theme/colors";

export function AccentSwitcher() {
  const { accent, setAccent } = useAccent();

  return (
    <Group gap={8} role="group" aria-label="Color de acento" wrap="nowrap">
      {accentIds.map((id) => {
        const item = accents[id];
        const pressed = accent === id;

        return (
          <Tooltip key={id} label={item.label}>
            <button
              type="button"
              className="accent-swatch"
              style={{ "--swatch": item.swatch } as CSSProperties}
              aria-label={`Acento ${item.label}`}
              aria-pressed={pressed}
              onClick={() => setAccent(id)}
            />
          </Tooltip>
        );
      })}
    </Group>
  );
}
