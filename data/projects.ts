import type { Project } from "@/data/types";

/**
 * Reemplaza los valores entre corchetes por datos reales.
 * `image` es opcional: si apunta a un archivo en /public, sustituye al wireframe.
 * Ejemplo: image: "/projects/sistema-de-permisos.png"
 */
const pendingFeatures = ["[CARACTERÍSTICA 1]", "[CARACTERÍSTICA 2]", "[CARACTERÍSTICA 3]"];

export const projects: Project[] = [
  {
    slug: "sistema-de-permisos",
    name: "Sistema de Permisos",
    summary: "[DESCRIPCIÓN DEL PROYECTO]",
    category: "[CATEGORÍA]",
    technologies: ["Next.js", "NestJS", "Docker"],
    problem: "[PROBLEMA]",
    solution: "[SOLUCIÓN]",
    features: pendingFeatures,
    architecture: ["Usuario", "Next.js", "NestJS", "PostgreSQL"],
    deployment: ["Cloudflare", "Caddy", "Docker", "Frontend / API / Database"],
    github: "[LINK GITHUB]",
    demo: "[LINK DEMO]",
    year: "[FECHA]",
    preview: "table",
    placeholder: true,
  },
  {
    slug: "plataforma-de-retazos",
    name: "Plataforma de Retazos",
    summary: "[DESCRIPCIÓN DEL PROYECTO]",
    category: "[CATEGORÍA]",
    technologies: ["[TECNOLOGÍA]"],
    problem: "[PROBLEMA]",
    solution: "[SOLUCIÓN]",
    features: pendingFeatures,
    architecture: ["[ORIGEN]", "[APLICACIÓN]", "[SERVICIO]", "[DATOS]"],
    deployment: ["[BORDE]", "[PROXY]", "[CONTENEDOR]", "[SERVICIOS]"],
    github: "[LINK GITHUB]",
    demo: "[LINK DEMO]",
    year: "[FECHA]",
    preview: "metrics",
    placeholder: true,
  },
  {
    slug: "pagina-web-de-simtexx",
    name: "Página web de Simtexx",
    summary: "[DESCRIPCIÓN DEL PROYECTO]",
    category: "[CATEGORÍA]",
    technologies: ["[TECNOLOGÍA]"],
    problem: "[PROBLEMA]",
    solution: "[SOLUCIÓN]",
    features: pendingFeatures,
    architecture: ["[ORIGEN]", "[APLICACIÓN]", "[SERVICIO]", "[DATOS]"],
    deployment: ["[BORDE]", "[PROXY]", "[CONTENEDOR]", "[SERVICIOS]"],
    github: "[LINK GITHUB]",
    demo: "[LINK DEMO]",
    year: "[FECHA]",
    preview: "split",
    placeholder: true,
  },
  {
    slug: "abogapp",
    name: "AbogApp",
    summary: "[DESCRIPCIÓN DEL PROYECTO]",
    category: "[CATEGORÍA]",
    technologies: ["[TECNOLOGÍA]"],
    problem: "[PROBLEMA]",
    solution: "[SOLUCIÓN]",
    features: pendingFeatures,
    architecture: ["[ORIGEN]", "[APLICACIÓN]", "[SERVICIO]", "[DATOS]"],
    deployment: ["[BORDE]", "[PROXY]", "[CONTENEDOR]", "[SERVICIOS]"],
    github: "[LINK GITHUB]",
    demo: "[LINK DEMO]",
    year: "[FECHA]",
    preview: "board",
    placeholder: true,
  },
];
