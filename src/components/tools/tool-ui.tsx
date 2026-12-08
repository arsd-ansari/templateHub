"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export const fieldClass =
  "h-10 w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm font-normal outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--primary)_24%,transparent)]";

export function ResultRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between border-b border-[var(--border)] py-2 ${strong ? "text-base font-semibold" : "text-sm"}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function CopyReset({ text, onReset }: { text: string; onReset: () => void }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2 no-print">
      <Button type="button" variant="outline" onClick={copy}>
        {copied ? "Copied" : "Copy result"}
      </Button>
      <Button type="button" variant="ghost" onClick={onReset}>
        Reset
      </Button>
    </div>
  );
}
