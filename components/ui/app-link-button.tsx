"use client";

import { Button, type ButtonProps } from "@mantine/core";
import Link from "next/link";
import type { ReactNode } from "react";

type AppLinkButtonProps = ButtonProps & {
  href: string;
  children: ReactNode;
};

export function AppLinkButton({ href, children, ...props }: AppLinkButtonProps) {
  return (
    <Button component={Link} href={href} {...props}>
      {children}
    </Button>
  );
}
