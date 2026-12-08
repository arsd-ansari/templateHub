"use client";

import { useMemo, useState } from "react";
import { CopyReset, ResultRow, fieldClass } from "@/components/tools/tool-ui";
import { calculateMargin, sellingPriceFromMargin } from "@/lib/margin-math";
import { formatInr, parseAmount } from "@/lib/money";

const DEFAULTS = { cost: "80", selling: "100", target: "20" };

export function MarginCalculator() {
  const [cost, setCost] = useState(DEFAULTS.cost);
  const [selling, setSelling] = useState(DEFAULTS.selling);
  const [target, setTarget] = useState(DEFAULTS.target);

  const result = useMemo(() => {
    const c = parseAmount(cost);
    const s = parseAmount(selling);
    if (c === null || s === null) return null;
    return calculateMargin(c, s);
  }, [cost, selling]);

  const suggested = useMemo(() => {
    const c = parseAmount(cost);
    const m = parseAmount(target);
    if (c === null || m === null) return null;
    return sellingPriceFromMargin(c, m);
  }, [cost, target]);

  const copyText = result
    ? [
        `Cost: ₹${formatInr(Number(cost))}`,
        `Selling price: ₹${formatInr(Number(selling))}`,
        `Profit: ₹${formatInr(result.profit)}`,
        `Margin: ${formatInr(result.marginPct)}%`,
        `Markup: ${formatInr(result.markupPct)}%`,
        suggested !== null ? `Selling price for ${target}% margin: ₹${formatInr(suggested)}` : "",
        "Estimate only. Not a P&L statement."
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <label className="grid gap-2 text-sm font-semibold">
        Cost (₹)
        <input className={fieldClass} inputMode="decimal" value={cost} onChange={(event) => setCost(event.target.value)} />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Selling price (₹)
        <input className={fieldClass} inputMode="decimal" value={selling} onChange={(event) => setSelling(event.target.value)} />
      </label>
      {result ? (
        <div className="grid gap-2">
          <div className="text-sm font-semibold">Result</div>
          <ResultRow label="Profit" value={`₹${formatInr(result.profit)}`} strong />
          <ResultRow label="Margin on selling price" value={`${formatInr(result.marginPct)}%`} />
          <ResultRow label="Markup on cost" value={`${formatInr(result.markupPct)}%`} />
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Enter a valid cost and selling price.</p>
      )}
      <label className="grid gap-2 text-sm font-semibold">
        Target margin (%) — find selling price
        <input className={fieldClass} inputMode="decimal" value={target} onChange={(event) => setTarget(event.target.value)} />
      </label>
      {suggested !== null ? (
        <ResultRow label={`Selling price for ${target}% margin`} value={`₹${formatInr(suggested)}`} />
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Target margin must be under 100%.</p>
      )}
      <CopyReset
        text={copyText}
        onReset={() => {
          setCost(DEFAULTS.cost);
          setSelling(DEFAULTS.selling);
          setTarget(DEFAULTS.target);
        }}
      />
    </form>
  );
}
