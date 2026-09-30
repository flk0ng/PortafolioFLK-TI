import {
  createTheme,
  type CSSVariablesResolver,
  type MantineThemeOverride,
} from "@mantine/core";

import type { AccentId } from "@/data/types";
import { blue, coffee, dark, green } from "@/theme/colors";

export function createAppTheme(accent: AccentId): MantineThemeOverride {
  return createTheme({
    primaryColor: accent,
    primaryShade: { light: 8, dark: 5 },
    autoContrast: true,
    luminanceThreshold: 0.42,
    respectReducedMotion: true,
    cursorType: "pointer",
    focusRing: "auto",
    white: "#fffcf8",
    black: "#141714",
    fontFamily: "var(--font-geist-sans), sans-serif",
    fontFamilyMonospace: "var(--font-geist-mono), ui-monospace, monospace",
    defaultRadius: "sm",
    radius: {
      xs: "2px",
      sm: "4px",
      md: "8px",
      lg: "12px",
      xl: "16px",
    },
    shadows: {
      xs: "0 1px 2px rgba(20, 23, 20, 0.04)",
      sm: "0 2px 8px rgba(20, 23, 20, 0.05)",
      md: "0 10px 28px rgba(20, 23, 20, 0.06)",
      lg: "0 18px 40px rgba(20, 23, 20, 0.08)",
      xl: "0 24px 48px rgba(20, 23, 20, 0.1)",
    },
    headings: {
      fontFamily: "var(--font-geist-sans), sans-serif",
      fontWeight: "600",
      textWrap: "balance",
      sizes: {
        h1: { fontSize: "2.75rem", lineHeight: "1.12", fontWeight: "600" },
        h2: { fontSize: "1.85rem", lineHeight: "1.2", fontWeight: "600" },
        h3: { fontSize: "1.2rem", lineHeight: "1.35", fontWeight: "600" },
        h4: { fontSize: "1.05rem", lineHeight: "1.4", fontWeight: "600" },
        h5: { fontSize: "0.95rem", lineHeight: "1.45", fontWeight: "600" },
        h6: { fontSize: "0.85rem", lineHeight: "1.45", fontWeight: "600" },
      },
    },
    colors: {
      green,
      coffee,
      blue,
      dark,
    },
    components: {
      Button: {
        defaultProps: {
          radius: "sm",
        },
      },
      ActionIcon: {
        defaultProps: {
          radius: "sm",
          variant: "default",
        },
      },
      Badge: {
        defaultProps: {
          radius: "sm",
          variant: "light",
        },
      },
      Card: {
        defaultProps: {
          radius: "md",
          withBorder: true,
          padding: "lg",
          shadow: "none",
        },
      },
      Paper: {
        defaultProps: {
          radius: "md",
        },
      },
      Tooltip: {
        defaultProps: {
          openDelay: 250,
          withArrow: false,
        },
      },
    },
  });
}

export const cssVariablesResolver: CSSVariablesResolver = (theme) => {
  const palette = theme.colors[theme.primaryColor] ?? theme.colors.green;
  const anchorLight = palette?.[8] ?? green[8];
  const anchorDark = palette?.[4] ?? green[4];

  return {
    variables: {
      "--app-header-height": "4rem",
    },
    light: {
      "--mantine-color-body": "#f3f1ec",
      "--mantine-color-text": "#1c211c",
      "--mantine-color-dimmed": "#5c665c",
      "--mantine-color-default": "#fffcf8",
      "--mantine-color-default-hover": "#f4f0e8",
      "--mantine-color-default-border": "#e0d8cc",
      "--mantine-color-default-color": "#1c211c",
      "--mantine-color-placeholder": "#7a8278",
      "--mantine-color-anchor": anchorLight,
      "--app-header": "#f3f1ec",
      "--app-surface": "#fffcf8",
      "--app-surface-muted": "#f6f3ed",
      "--app-border": "#e0d8cc",
      "--app-border-strong": "#cfc6ba",
      "--app-coffee": "#7a5c3a",
    },
    dark: {
      "--mantine-color-body": "#0e100e",
      "--mantine-color-text": "#e7ece6",
      "--mantine-color-dimmed": "#9aa39a",
      "--mantine-color-default": "#171b17",
      "--mantine-color-default-hover": "#1e241e",
      "--mantine-color-default-border": "#2c332c",
      "--mantine-color-default-color": "#e7ece6",
      "--mantine-color-placeholder": "#6e786e",
      "--mantine-color-anchor": anchorDark,
      "--app-header": "#0e100e",
      "--app-surface": "#171b17",
      "--app-surface-muted": "#121512",
      "--app-border": "#2c332c",
      "--app-border-strong": "#3d463d",
      "--app-coffee": "#c4a27a",
    },
  };
};
