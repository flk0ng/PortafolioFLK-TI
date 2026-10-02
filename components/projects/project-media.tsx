"use client";

import { Skeleton } from "@mantine/core";
import Image from "next/image";
import { useState } from "react";

import { ProjectCarousel } from "@/components/projects/project-carousel";
import { ProjectWireframe } from "@/components/projects/project-wireframe";
import type { Project } from "@/data/types";

export function ProjectMedia({ project }: { project: Project }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (project.images && project.images.length > 1) {
    return <ProjectCarousel images={project.images} name={project.name} />;
  }

  if (!project.image || failed) {
    return <ProjectWireframe variant={project.preview} label={project.name} />;
  }

  return (
    <div className="wireframe">
      {loaded ? null : <Skeleton className="wireframe-skeleton" radius={0} />}
      <Image
        src={project.image}
        alt={`Captura de ${project.name}`}
        fill
        sizes="(max-width: 62em) 100vw, 50vw"
        className={loaded ? "wireframe-image" : "wireframe-image is-loading"}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
      <span className="wireframe-caption">[SCREENSHOT]</span>
    </div>
  );
}
