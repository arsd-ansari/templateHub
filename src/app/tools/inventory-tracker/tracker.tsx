"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyReset, fieldClass } from "@/components/tools/tool-ui";
import { inventoryLine, summarizeInventory } from "@/lib/inventory-math";
import { formatInr, parseAmount } from "@/lib/money";

type Row = { sku: string; name: string; qty: string; cost: string; selling: string };

const STORAGE_KEY = "th-inventory-tracker";
const SAMPLE: Row[] = [
  { sku: "SKU-1", name: "Notebook", qty: "10", cost: "80", selling: "100" },
  { sku: "SKU-2", name: "Pen box", qty: "5", cost: "40", selling: "60" }
];

export function InventoryTracker() {
  const [rows, setRows] = useState<Row[]>(SAMPLE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Row[];
        if (Array.isArray(parsed) && parsed.length > 0) setRows(parsed);
      }
    } catch {
      /* keep sample */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  }, [ready, rows]);

  const computed = useMemo(() => {
    const parsed = rows.map((row) => {
      const qty = parseAmount(row.qty);
      const cost = parseAmount(row.cost);
      const selling = parseAmount(row.selling);
      if (qty === null || cost === null || selling === null) return null;
      const line = inventoryLine({ qty, cost, selling });
      if (!line) return null;
      return { row, qty, cost, selling, line };
    });
    if (parsed.some((item) => !item)) return null;
    const readyRows = parsed as NonNullable<(typeof parsed)[number]>[];
    const summary = summarizeInventory(readyRows.map((item) => ({ qty: item.qty, cost: item.cost, selling: item.selling })));
    return { readyRows, summary };
  }, [rows]);

  const copyText = computed?.summary
    ? [
        `SKUs: ${computed.summary.skuCount}`,
        `Stock value: ₹${formatInr(computed.summary.stockValue)}`,
        `Sale value: ₹${formatInr(computed.summary.saleValue)}`,
        `Profit at list: ₹${formatInr(computed.summary.profit)}`,
        "Stays on this device. Not a stock register."
      ].join("\n")
    : "";

  function update(index: number, patch: Partial<Row>) {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  return (
    <div className="mt-8 grid gap-8">
      <form className="no-print grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
        {rows.map((row, index) => (
          <div key={index} className="grid gap-2 rounded-md border border-[var(--border)] p-3 sm:grid-cols-5">
            <input className={fieldClass} placeholder="SKU" value={row.sku} onChange={(event) => update(index, { sku: event.target.value })} />
            <input className={fieldClass} placeholder="Name" value={row.name} onChange={(event) => update(index, { name: event.target.value })} />
            <input className={fieldClass} placeholder="Qty" inputMode="decimal" value={row.qty} onChange={(event) => update(index, { qty: event.target.value })} />
            <input className={fieldClass} placeholder="Cost" inputMode="decimal" value={row.cost} onChange={(event) => update(index, { cost: event.target.value })} />
            <input className={fieldClass} placeholder="Selling" inputMode="decimal" value={row.selling} onChange={(event) => update(index, { selling: event.target.value })} />
            {rows.length > 1 ? (
              <button type="button" className="text-left text-sm text-[var(--muted-foreground)] sm:col-span-5" onClick={() => setRows((current) => current.filter((_, i) => i !== index))}>
                Remove row
              </button>
            ) : null}
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => setRows((current) => [...current, { sku: "", name: "", qty: "0", cost: "0", selling: "0" }])}>
          Add SKU
        </Button>
      </form>

      <article className="print-sheet rounded-lg border border-[var(--border)] bg-white p-6 text-black">
        <div className="text-xs font-semibold uppercase tracking-wide">Inventory</div>
        {computed?.summary ? (
          <p className="mt-2 text-sm">
            {computed.summary.skuCount} SKUs · Stock <strong>₹{formatInr(computed.summary.stockValue)}</strong> · At list{" "}
            <strong>₹{formatInr(computed.summary.saleValue)}</strong> · Profit <strong>₹{formatInr(computed.summary.profit)}</strong>
          </p>
        ) : (
          <p className="mt-2 text-sm">Enter quantity, cost, and selling price for each SKU.</p>
        )}
        <table className="mt-4 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="py-2">SKU</th>
              <th className="py-2">Name</th>
              <th className="py-2">Qty</th>
              <th className="py-2">Stock value</th>
              <th className="py-2">Margin</th>
            </tr>
          </thead>
          <tbody>
            {computed
              ? computed.readyRows.map((item, index) => (
                  <tr key={index} className="border-b border-neutral-200">
                    <td className="py-2">{item.row.sku}</td>
                    <td className="py-2">{item.row.name}</td>
                    <td className="py-2">{item.qty}</td>
                    <td className="py-2">₹{formatInr(item.line.stockValue)}</td>
                    <td className="py-2">{formatInr(item.line.marginPct)}%</td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
        <p className="mt-6 text-xs text-neutral-600">
          Helper only. Stock value = qty × cost. Margin is on selling price. Rows stay in this browser. Not a warehouse register. Sample notebook: 10 × ₹80 cost / ₹100 list → stock ₹800, margin 20%.
        </p>
      </article>

      <div className="no-print flex flex-wrap gap-2">
        <Button type="button" onClick={() => window.print()}>
          Print / Save as PDF
        </Button>
        <CopyReset
          text={copyText}
          onReset={() => {
            setRows(SAMPLE);
            window.localStorage.removeItem(STORAGE_KEY);
          }}
        />
      </div>
    </div>
  );
}
