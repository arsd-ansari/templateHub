import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { CatalogTool } from "@/constants/tools";
import { categoryName } from "@/lib/tools";

export function ToolCard({ tool }: { tool: CatalogTool }) {
  const body = (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-heading font-semibold">{tool.title}</span>
        <Badge>{categoryName(tool.category)}</Badge>
        {tool.status === "next" ? <Badge>Coming next</Badge> : null}
        {tool.region === "IN" ? <Badge>India</Badge> : null}
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">{tool.description}</p>
    </>
  );

  if (tool.status !== "live") {
    return <article className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 opacity-80">{body}</article>;
  }

  return (
    <Link href={tool.href} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 hover:bg-[var(--muted)]">
      {body}
    </Link>
  );
}
