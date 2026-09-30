"use client";

import { MantineProvider } from "@mantine/core";
import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

import type { AccentId } from "@/data/types";
import { accentIds } from "@/theme/colors";
import { createAppTheme, cssVariablesResolver } from "@/theme/theme";

const STORAGE_KEY = "portfolio-accent";
const listeners = new Set<() => void>();

type AccentContextValue = {
  accent: AccentId;
  setAccent: (accent: AccentId) => void;
};

const AccentContext = createContext<AccentContextValue | null>(null);

function isAccentId(value: string | null): value is AccentId {
  return accentIds.some((accent) => accent === value);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getAccent(): AccentId {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isAccentId(stored) ? stored : "green";
}

function getServerAccent(): AccentId {
  return "green";
}

function setAccent(value: AccentId) {
  window.localStorage.setItem(STORAGE_KEY, value);
  listeners.forEach((listener) => listener());
}

export function AppProviders({ children }: { children: ReactNode }) {
  const accent = useSyncExternalStore(subscribe, getAccent, getServerAccent);
  const theme = useMemo(() => createAppTheme(accent), [accent]);
  const value = useMemo(() => ({ accent, setAccent }), [accent]);

  return (
    <MantineProvider
      theme={theme}
      defaultColorScheme="dark"
      cssVariablesResolver={cssVariablesResolver}
    >
      <AccentContext.Provider value={value}>{children}</AccentContext.Provider>
    </MantineProvider>
  );
}

export function useAccent() {
  const context = useContext(AccentContext);

  if (!context) {
    throw new Error("useAccent debe usarse dentro de AppProviders");
  }

  return context;
}
