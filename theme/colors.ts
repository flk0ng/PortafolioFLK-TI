import type { MantineColorsTuple } from "@mantine/core";

import type { AccentId } from "@/data/types";

export const green: MantineColorsTuple = [
  "#f2f8f4",
  "#dceee3",
  "#b7ddc6",
  "#86c5a1",
  "#5aad7c",
  "#3d9464",
  "#2f7a51",
  "#266444",
  "#1c4e36",
  "#143828",
];

export const coffee: MantineColorsTuple = [
  "#f8f4ee",
  "#efe4d4",
  "#e0ccb0",
  "#c9aa80",
  "#b08b5c",
  "#96724a",
  "#7d5e3c",
  "#664c31",
  "#513c27",
  "#3b2c1c",
];

export const blue: MantineColorsTuple = [
  "#f1f6f9",
  "#dce8f0",
  "#b7d1e2",
  "#87b3cc",
  "#5a94b6",
  "#3d7a9e",
  "#316483",
  "#28516b",
  "#204156",
  "#173143",
];

export const dark: MantineColorsTuple = [
  "#e7ece6",
  "#c5ccc3",
  "#9aa39a",
  "#6d776d",
  "#3a423a",
  "#2a312a",
  "#1c211c",
  "#0e100e",
  "#0a0c0a",
  "#070807",
];

export const accents: Record<AccentId, { label: string; swatch: string }> = {
  green: { label: "Verde", swatch: green[5] },
  coffee: { label: "Café", swatch: coffee[5] },
  blue: { label: "Azul", swatch: blue[5] },
};

export const accentIds = Object.keys(accents) as AccentId[];
