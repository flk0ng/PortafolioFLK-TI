export const site = {
  name: "FLK-IT",
  title: "FLK-IT | Informático",
  description:
    "Portafolio profesional de FLK-IT, informático enfocado en desarrollo de aplicaciones, infraestructura TI y soluciones tecnológicas.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es_ES",
} as const;

export const profile = {
  name: "FLK-IT",
  brand: "FLK-IT",
  handle: "FLK-IT@PORTFOLIO",
  role: "Informático",
  headline: "Informático enfocado en desarrollo de aplicaciones y soluciones TI.",
  summary:
    "Desarrollo interfaces web, automatizo procesos y trabajo con infraestructura tecnológica para resolver problemas reales.",
  statement:
    "Soy un informático que utiliza el desarrollo y la tecnología para resolver problemas reales.",
  status: "Available",
  areas: ["Development", "Infrastructure", "IT", "Automation"],
  footerLine: "Development · IT · Infrastructure",
  copyright: "© 2026 FLK-IT",
  whoami: ["FLK-IT", "Informático"],
  profileLines: [
    "Desarrollo de aplicaciones",
    "Infraestructura TI",
    "Soporte tecnológico",
    "Automatización",
  ],
  focus: ["Full Stack", "Arquitectura", "Cloud", "DevOps"],
  links: {
    github: "[LINK GITHUB]",
    linkedin: "[LINK LINKEDIN]",
    email: "[EMAIL]",
    cv: "[CV]",
  },
} as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: site.description,
  knowsAbout: [
    "Desarrollo de aplicaciones web",
    "Frontend",
    "Backend",
    "Infraestructura TI",
    "Soporte informático",
    "Microsoft 365",
    "Linux",
    "Docker",
    "Automatización",
  ],
};
