import type { Capability } from "@/data/types";

export const capabilities: Capability[] = [
  {
    id: "development",
    title: "Development",
    summary: "Aplicaciones web modernas",
    items: ["Next.js", "React", "TypeScript", "UI / UX"],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "APIs y servicios",
    items: ["NestJS", "Node.js", "TypeORM", "PostgreSQL", "REST", "JWT"],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    summary: "Despliegue y administración",
    items: ["Linux", "Docker", "Cloud", "Git", "Cloudflare", "Caddy"],
  },
  {
    id: "it-support",
    title: "IT Support",
    summary: "Soporte e infraestructura empresarial",
    items: ["Microsoft 365", "Windows Server", "Redes", "Hardware", "Sistemas"],
  },
];
