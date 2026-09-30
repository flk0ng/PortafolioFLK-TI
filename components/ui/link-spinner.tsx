"use client";

import { useLinkStatus } from "next/link";
import { Loader } from "@mantine/core";

export function LinkSpinner() {
  const { pending } = useLinkStatus();

  if (!pending) {
    return null;
  }

  return <Loader size={14} color="currentColor" aria-label="Cargando" />;
}
