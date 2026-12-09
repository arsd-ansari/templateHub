"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyReset, fieldClass } from "@/components/tools/tool-ui";
import { EXPENSE_CATEGORIES, summarizeExpenses } from "@/lib/expense-math";
import { formatInr, parseAmount } from "@/lib/money";

type Row = { date: string; category: string; description: string; amount: string };

const STORAGE_KEY = "th-expense-tracker";
const SAMPLE: Row[] = [
  { date: "2026-12-01", category: "Rent", description: "Shop rent December", amount: "15000" },
  { date: "2026-12-03", category: "Travel", description: "Local courier", amount: "500" },
  { date: "2026-12-05", category: "Office", description: "Stationery", amount: "800" }
];

export function ExpenseTracker() {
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

  const summary = useMemo(() => {
    const parsed = rows
      .map((row) => {
        const amount = parseAmount(row.amount);
        if (amount === null) return null;
        return { category: row.category, amount };
      })
      .filter((row): row is { category: string; amount: number } => Boolean(row));
    return summarizeExpenses(parsed);
  }, [rows]);

  const copyText = [
    `Expense total: ₹${formatInr(summary.total)} (${summary.count} rows)`,
    ...summary.byCategory.map((item) => `${item.category}: ₹${formatInr(item.amount)} (${formatInr(item.pct)}%)`),
    "Stays on this device. Not a filed account."
  ].join("\n");

  function update(index: number, patch: Partial<Row>) {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  return (
    <div className="mt-8 grid gap-8">
      <form className="no-print grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
        {rows.map((row, index) => (
          <div key={index} className="grid gap-2 rounded-md border border-[var(--border)] p-3 sm:grid-cols-4">
            <input className={fieldClass} type="date" value={row.date} onChange={(event) => update(index, { date: event.target.value })} />
            <select className={fieldClass} value={row.category} onChange={(event) => update(index, { category: event.target.value })}>
              {EXPENSE_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <input className={fieldClass} placeholder="Description" value={row.description} onChange={(event) => update(index, { description: event.target.value })} />
            <input className={fieldClass} placeholder="Amount" inputMode="decimal" value={row.amount} onChange={(event) => update(index, { amount: event.target.value })} />
            {rows.length > 1 ? (
              <button type="button" className="text-left text-sm text-[var(--muted-foreground)] sm:col-span-4" onClick={() => setRows((current) => current.filter((_, i) => i !== index))}>
                Remove row
              </button>
            ) : null}
          </div>
        ))}
        <Button type="button" variant="outline" onClick={() => setRows((current) => [...current, { date: "2026-12-09", category: "Miscellaneous", description: "", amount: "0" }])}>
          Add expense
        </Button>
      </form>

      <article className="print-sheet rounded-lg border border-[var(--border)] bg-white p-6 text-black">
        <div className="text-xs font-semibold uppercase tracking-wide">Expense summary</div>
        <p className="mt-2 text-sm">{summary.count} rows · Total <strong>₹{formatInr(summary.total)}</strong></p>
        <table className="mt-4 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="py-2">Category</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Share</th>
            </tr>
          </thead>
          <tbody>
            {summary.byCategory.map((item) => (
              <tr key={item.category} className="border-b border-neutral-200">
                <td className="py-2">{item.category}</td>
                <td className="py-2">₹{formatInr(item.amount)}</td>
                <td className="py-2">{formatInr(item.pct)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-xs text-neutral-600">
          Helper only. Rows stay in this browser (local storage). Not a filed account or GST return. Sample: rent ₹15,000 + travel ₹500 + office ₹800 = ₹16,300.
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
