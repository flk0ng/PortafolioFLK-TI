import type { SystemBlock } from "@/data/types";
import { TokenText } from "@/components/ui/token-text";

type SystemPanelProps = {
  title: string;
  blocks: SystemBlock[];
};

export function SystemPanel({ title, blocks }: SystemPanelProps) {
  return (
    <div className="system-panel">
      <div className="system-panel-bar">
        <span className="system-dot is-primary" aria-hidden="true" />
        <span className="system-dot is-coffee" aria-hidden="true" />
        <span className="system-dot" aria-hidden="true" />
        <span className="system-panel-title">{title}</span>
      </div>
      <div className="system-panel-body">
        {blocks.map((block) => (
          <div key={block.command}>
            <div className="prompt">&gt; {block.command}</div>
            {block.lines.map((line) => (
              <p key={`${block.command}-${line.text}`} className="system-output">
                {line.status ? (
                  <span className="status-line">
                    <span className="status-dot" aria-hidden="true" />
                    <TokenText value={line.text} />
                  </span>
                ) : (
                  <TokenText value={line.text} />
                )}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
