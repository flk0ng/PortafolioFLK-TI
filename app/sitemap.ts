import type { MetadataRoute } from "next";

import { site } from "@/data/profile";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects().map((project) => ({
    url: `${site.url}/proyectos/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: site.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/proyectos`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/recursos`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...projects,
  ];
}
