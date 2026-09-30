import type { TechnologyGroup } from "@/data/types";

export const technologies: TechnologyGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Mantine", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    items: ["NestJS", "Node.js", "TypeORM", "JWT", "REST API"],
  },
  {
    id: "database",
    title: "Database",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    id: "devops",
    title: "DevOps / Infrastructure",
    items: ["Docker", "Linux", "Git", "GitHub", "Cloudflare", "Caddy"],
  },
  {
    id: "enterprise",
    title: "Enterprise / IT",
    items: [
      "Microsoft 365",
      "Windows Server",
      "Exchange",
      "Teams",
      "SharePoint",
      "Networking",
    ],
  },
];
