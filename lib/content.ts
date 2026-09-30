export function isPlaceholder(value: string) {
  return /^\[[^\]]+\]$/.test(value.trim());
}

export function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function resolveHref(value: string, kind: "url" | "email" | "file" = "url") {
  const trimmed = value.trim();

  if (!trimmed || isPlaceholder(trimmed)) {
    return null;
  }

  if (kind === "email") {
    if (trimmed.startsWith("mailto:")) {
      return trimmed;
    }

    return trimmed.includes("@") ? `mailto:${trimmed}` : null;
  }

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:")
  ) {
    return trimmed;
  }

  return null;
}
