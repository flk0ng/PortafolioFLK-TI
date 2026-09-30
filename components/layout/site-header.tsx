"use client";

import {
  Burger,
  Container,
  Drawer,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";

import { AccentSwitcher } from "@/components/layout/accent-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ResourceLink } from "@/components/ui/resource-link";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

function sectionHref(id: string, pathname: string) {
  return pathname === "/" ? `#${id}` : `/#${id}`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [opened, { toggle, close }] = useDisclosure(false);
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const onNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    close();

    if (pathname !== "/") {
      return;
    }

    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <Container size={1120} px="md" className="header-inner">
        <Group justify="space-between" align="center" h="100%" wrap="nowrap" gap="md">
          <Link href="/#inicio" className="brand" onClick={(event) => onNavigate(event, "inicio")}>
            {profile.brand}
          </Link>

          <Group component="nav" aria-label="Secciones" gap="lg" visibleFrom="md" wrap="nowrap">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={sectionHref(item.id, pathname)}
                className="nav-link"
                aria-current={pathname === "/" && active === item.id ? "true" : undefined}
                onClick={(event) => onNavigate(event, item.id)}
              >
                {item.label}
              </Link>
            ))}
          </Group>

          <Group gap="sm" wrap="nowrap">
            <Group gap="sm" visibleFrom="md" wrap="nowrap">
              <AccentSwitcher />
              <ThemeToggle />
            </Group>
            <Group gap="xs" visibleFrom="xl" wrap="nowrap">
              <ResourceLink label="GitHub" value={profile.links.github} variant="subtle" />
              <ResourceLink label="LinkedIn" value={profile.links.linkedin} variant="subtle" />
              <ResourceLink label="CV" value={profile.links.cv} kind="file" variant="subtle" />
            </Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              aria-label={opened ? "Cerrar menú" : "Abrir menú"}
            />
          </Group>
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        title="Navegación"
        padding="lg"
        hiddenFrom="md"
      >
        <Stack gap="lg">
          <nav aria-label="Secciones">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={sectionHref(item.id, pathname)}
                className="drawer-link"
                aria-current={pathname === "/" && active === item.id ? "true" : undefined}
                onClick={(event) => onNavigate(event, item.id)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Group justify="space-between">
            <Text size="sm" c="dimmed">
              Apariencia
            </Text>
            <Group gap="sm">
              <AccentSwitcher />
              <ThemeToggle />
            </Group>
          </Group>
          <Stack gap="sm">
            <ResourceLink label="GitHub" value={profile.links.github} variant="default" fullWidth />
            <ResourceLink label="LinkedIn" value={profile.links.linkedin} variant="default" fullWidth />
            <ResourceLink label="CV" value={profile.links.cv} kind="file" variant="default" fullWidth />
          </Stack>
        </Stack>
      </Drawer>
    </header>
  );
}
