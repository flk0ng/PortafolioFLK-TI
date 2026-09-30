import { isPlaceholder } from "@/lib/content";

export function TokenText({ value }: { value: string }) {
  if (!isPlaceholder(value)) {
    return value;
  }

  return <span className="token">{value}</span>;
}
