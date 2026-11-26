import per1 from "@/app/img/per1.png";
import per2 from "@/app/img/per2.png";
import per3 from "@/app/img/per3.png";
import per4 from "@/app/img/per4.png";
import per5 from "@/app/img/per5.png";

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
    summary: "[Solicitud y aprobacion de permisos laborales para empleados. Digitalizacion de procesos.]",
    category: "[CATEGORÍA]",
    technologies: ["React", "Node.js", "PostgreSQL"],
    problem: "[Empresa requiere evitar el uso de papel en el proceso de solicitud y aprobacion de permisos laborales para empleados. y mantener un registro de los permisos aprobados.]",
    solution: "[Sistema web para la solicitud y aprobacion de permisos laborales para empleados. Digitalizacion de procesos, registro de permisos aprobados,control de usuarios]",
    features: pendingFeatures,
    architecture: ["Usuario", "React", "Node.js", "PostgreSQL"],
    deployment: ["Cloudflare", "Caddy", "Docker", "Frontend / API / Database"],
    github: "[https://github.com/flk0ng/Recepcion-Despachos",
    demo: "[https://permisos.simtexx.tech/]",
    year: "[2026]",
    preview: "table",
    images: [per1.src, per2.src, per3.src, per4.src, per5.src],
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
    summary: "[Pagina web para la empresa Simtexx. Informacion de la empresa, servicios, productos, contacto, etc.]",
    category: "[CATEGORÍA]",
    technologies: ["Next.js", "Mantine", "TypeScript"],
    problem: "[Pagina web estatica, queria modernizar la pagina web de la empresa y hacerla mas responsiva y facil de mantener.]",
    solution: "[Pagina web moderna, responsiva, facil de mantener, con un diseño moderno y atractivo.]",
    features: pendingFeatures,
    architecture: ["[ORIGEN]", "[APLICACIÓN]", "[SERVICIO]", "[DATOS]"],
    deployment: ["[BORDE]", "[PROXY]", "[CONTENEDOR]", "[SERVICIOS]"],
    github: "[https://github.com/flk0ng/simtexx-pageV2]",
    demo: "[https://www.simtexx.cl/]",
    year: "[2026]",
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
  {
    slug: "reservaCamionetas",
    name: "Reserva de Camionetas",
    summary: "[Reserva de camionetas y control de vehiculos de la empresa.]",
    category: "[Desarrollo Web]",
    technologies: ["React", "nestjs", "PostgreSQL", "Entra ID"],
    problem: "[Desconocimiento de la disponibilidad de camionetas con un control que se realizaba en Formularios. ]",
    solution: "[Sistema web para la reserva de camionetas y vehiculos de la empresa. Donde pueden agregar, editar, eliminar, bloquear y ver la disponibilidad de los vehiculos. Se trabajo con el Entra ID de microsoft para el login de usuarios.]",
    features: pendingFeatures,
    architecture: ["Usuario", "React", "Node.js", "PostgreSQL"],
    deployment: ["Cloudflare", "Caddy", "Docker", "Frontend / API / Database"],
    github: "[https://github.com/flk0ng/Recepcion-Despachos",
    demo: "[https://camionetas.simtexx.cl/]",
    year: "[2026]",
    preview: "table",
    placeholder: true,
  },
];
