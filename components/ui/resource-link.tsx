import { Button, Tooltip } from "@mantine/core";
import type { ButtonProps } from "@mantine/core";

import { isExternalHref, resolveHref } from "@/lib/content";

type ResourceLinkProps = {
  label: string;
  value: string;
  kind?: "url" | "email" | "file";
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  fullWidth?: boolean;
};

export function ResourceLink({
  label,
  value,
  kind = "url",
  variant = "default",
  size = "sm",
  fullWidth = false,
}: ResourceLinkProps) {
  const href = resolveHref(value, kind);

  if (!href) {
    return (
      <Tooltip label={value} position="bottom">
        <span style={{ display: fullWidth ? "flex" : "inline-flex", width: fullWidth ? "100%" : undefined }}>
          <Button variant={variant} size={size} fullWidth={fullWidth} disabled aria-disabled="true">
            {label}
          </Button>
        </span>
      </Tooltip>
    );
  }

  const external = isExternalHref(href);

  return (
    <Button
      component="a"
      href={href}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      download={kind === "file" ? true : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {label}
    </Button>
  );
}
