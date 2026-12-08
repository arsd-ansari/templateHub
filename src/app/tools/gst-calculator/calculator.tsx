"use client";

import { useMemo, useState } from "react";
import { CopyReset, ResultRow, fieldClass } from "@/components/tools/tool-ui";
import { splitGst } from "@/lib/gst-math";
import { formatInr, parseAmount } from "@/lib/money";

const RATES = [0, 5, 12, 18, 28];
const DEFAULTS = { amount: "18500", rate: "5", place: "intra" as const, inclusive: false };

export function GstCalculator() {
  const [amount, setAmount] = useState(DEFAULTS.amount);
  const [rate, setRate] = useState(DEFAULTS.rate);
  const [place, setPlace] = useState<"intra" | "inter">(DEFAULTS.place);
  const [inclusive, setInclusive] = useState(DEFAULTS.inclusive);

  const result = useMemo(() => {
    const entered = parseAmount(amount);
    const pct = parseAmount(rate);
    if (entered === null || pct === null) return null;
    return splitGst(entered, pct, place, inclusive);
  }, [amount, rate, place, inclusive]);

  const copyText = result
    ? [
        `Taxable value: ₹${formatInr(result.taxable)}`,
        `CGST: ₹${formatInr(result.cgst)}`,
        `SGST: ₹${formatInr(result.sgst)}`,
        `IGST: ₹${formatInr(result.igst)}`,
        `Invoice total: ₹${formatInr(result.total)}`,
        place === "intra" ? "Place: intra-state (CGST + SGST)" : "Place: inter-state (IGST)",
        "Helper only. Not a GST return."
      ].join("\n")
    : "";

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <label className="grid gap-2 text-sm font-semibold">
        Amount (₹)
        <input className={fieldClass} inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} />
      </label>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">This amount is</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="inclusive" checked={!inclusive} onChange={() => setInclusive(false)} />
          Exclusive of GST (taxable value)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="inclusive" checked={inclusive} onChange={() => setInclusive(true)} />
          Inclusive of GST (you have the total)
        </label>
      </fieldset>
      <label className="grid gap-2 text-sm font-semibold">
        GST rate
        <select className={fieldClass} value={rate} onChange={(event) => setRate(event.target.value)}>
          {RATES.map((item) => (
            <option key={item} value={String(item)}>
              {item}%
            </option>
          ))}
        </select>
      </label>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">Place of supply</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="place" checked={place === "intra"} onChange={() => setPlace("intra")} />
          Intra-state (CGST + SGST)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="place" checked={place === "inter"} onChange={() => setPlace("inter")} />
          Inter-state (IGST)
        </label>
      </fieldset>
      {result ? (
        <div className="grid gap-2">
          <div className="text-sm font-semibold">Result</div>
          <ResultRow label="Taxable value" value={`₹${formatInr(result.taxable)}`} />
          <ResultRow label="CGST" value={`₹${formatInr(result.cgst)}`} />
          <ResultRow label="SGST" value={`₹${formatInr(result.sgst)}`} />
          <ResultRow label="IGST" value={`₹${formatInr(result.igst)}`} />
          <ResultRow label="Invoice total" value={`₹${formatInr(result.total)}`} strong />
          <CopyReset
            text={copyText}
            onReset={() => {
              setAmount(DEFAULTS.amount);
              setRate(DEFAULTS.rate);
              setPlace(DEFAULTS.place);
              setInclusive(DEFAULTS.inclusive);
            }}
          />
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Enter a valid amount.</p>
      )}
    </form>
  );
}
