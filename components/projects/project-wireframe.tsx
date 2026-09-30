import type { ProjectPreview } from "@/data/types";

type ProjectWireframeProps = {
  variant: ProjectPreview;
  label: string;
};

export function ProjectWireframe({ variant, label }: ProjectWireframeProps) {
  return (
    <div className="wireframe" role="img" aria-label={`Marcador de posición de captura: ${label}`}>
      <svg className="wireframe-svg" viewBox="0 0 640 400" aria-hidden="true">
        <rect width="640" height="400" fill="var(--app-surface-muted)" />
        <rect x="24" y="24" width="592" height="36" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
        <rect x="40" y="36" width="72" height="12" rx="2" fill="var(--mantine-primary-color-filled)" opacity="0.85" />
        <rect x="480" y="36" width="48" height="12" rx="2" fill="var(--app-border)" />
        <rect x="540" y="36" width="48" height="12" rx="2" fill="var(--app-coffee)" opacity="0.7" />
        {variant === "table" ? <TableBody /> : null}
        {variant === "metrics" ? <MetricsBody /> : null}
        {variant === "split" ? <SplitBody /> : null}
        {variant === "board" ? <BoardBody /> : null}
      </svg>
      <span className="wireframe-caption">[SCREENSHOT]</span>
    </div>
  );
}

function TableBody() {
  return (
    <>
      <rect x="24" y="80" width="140" height="296" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
      <rect x="184" y="80" width="432" height="40" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
      {[0, 1, 2, 3, 4].map((row) => (
        <rect
          key={row}
          x="184"
          y={136 + row * 48}
          width="432"
          height="36"
          rx="4"
          fill="var(--app-surface)"
          stroke="var(--app-border)"
        />
      ))}
    </>
  );
}

function MetricsBody() {
  return (
    <>
      {[0, 1, 2].map((column) => (
        <rect
          key={column}
          x={24 + column * 204}
          y="80"
          width="188"
          height="88"
          rx="4"
          fill="var(--app-surface)"
          stroke="var(--app-border)"
        />
      ))}
      <rect x="24" y="184" width="592" height="192" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
      <path
        d="M56 330 C140 300, 180 250, 260 270 S400 220, 480 240 560 200, 584 214"
        fill="none"
        stroke="var(--mantine-primary-color-filled)"
        strokeWidth="3"
      />
    </>
  );
}

function SplitBody() {
  return (
    <>
      <rect x="24" y="80" width="360" height="296" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
      <rect x="404" y="80" width="212" height="140" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
      <rect x="404" y="236" width="212" height="140" rx="4" fill="var(--app-surface)" stroke="var(--app-border)" />
      <rect x="48" y="108" width="160" height="12" rx="2" fill="var(--app-border)" />
      <rect x="48" y="136" width="280" height="8" rx="2" fill="var(--app-border)" />
      <rect x="48" y="156" width="240" height="8" rx="2" fill="var(--app-border)" />
    </>
  );
}

function BoardBody() {
  return (
    <>
      {[0, 1, 2].map((column) => (
        <rect
          key={column}
          x={24 + column * 204}
          y="80"
          width="188"
          height="296"
          rx="4"
          fill="var(--app-surface)"
          stroke="var(--app-border)"
        />
      ))}
      {[0, 1, 2].map((column) => (
        <rect
          key={`card-${column}`}
          x={40 + column * 204}
          y="108"
          width="156"
          height="64"
          rx="4"
          fill="var(--app-surface-muted)"
          stroke="var(--app-border)"
        />
      ))}
    </>
  );
}
