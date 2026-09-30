"use client";

import { ActionIcon, Tooltip, useMantineColorScheme } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

export function ThemeToggle() {
  const { toggleColorScheme } = useMantineColorScheme();

  return (
    <Tooltip label="Cambiar modo de color">
      <ActionIcon
        variant="default"
        size="lg"
        aria-label="Cambiar modo de color"
        onClick={() => toggleColorScheme()}
      >
        <IconSun className="scheme-icon scheme-icon-sun" size={18} stroke={1.6} />
        <IconMoon className="scheme-icon scheme-icon-moon" size={18} stroke={1.6} />
      </ActionIcon>
    </Tooltip>
  );
}
