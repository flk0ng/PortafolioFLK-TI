import Link from "next/link";

import { ResourceGrid } from "@/components/resources/resource-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { WindowSection } from "@/components/ui/window-section";
import { resources } from "@/data/resources";

const previewCount = 6;

export function Resources() {
  const preview = resources.slice(0, previewCount);
  const hasMore = resources.length > previewCount;

  return (
    <WindowSection id="recursos" labelledBy="recursos-heading">
      <SectionHeading
        id="recursos-heading"
        eyebrow="Recursos"
        title="Recursos externos"
        description="Referencias de diseño, desarrollo, utilidades y diagramas."
      />
      <ResourceGrid resources={preview} />
      {hasMore ? (
        <Link href="/recursos" className="index-link">
          Ver más…
        </Link>
      ) : null}
    </WindowSection>
  );
}
