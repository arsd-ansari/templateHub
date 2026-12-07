"use client";

import { useMemo, useState } from "react";

const RATES = [0, 5, 12, 18, 28];

function round2(n: number) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function inr(n: number) {
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function GstCalculator() {
  const [amount, setAmount] = useState("18500");
  const [rate, setRate] = useState("5");
  const [place, setPlace] = useState<"intra" | "inter">("intra");
  const [inclusive, setInclusive] = useState(false);

  const result = useMemo(() => {
    const entered = Number(amount);
    const pct = Number(rate);
    if (!Number.isFinite(entered) || entered < 0 || !Number.isFinite(pct)) return null;
    const taxable = inclusive ? round2((entered * 100) / (100 + pct)) : round2(entered);
    const tax = inclusive ? round2(entered - taxable) : round2((taxable * pct) / 100);
    if (place === "inter") {
      return { taxable, cgst: 0, sgst: 0, igst: tax, total: round2(taxable + tax) };
    }
    const cgst = round2(tax / 2);
    const sgst = round2(tax - cgst);
    return { taxable, cgst, sgst, igst: 0, total: round2(taxable + cgst + sgst) };
  }, [amount, rate, place, inclusive]);

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <label className="grid gap-2 text-sm font-semibold">
        Amount (₹)
        <input
          className="h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm font-normal outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--primary)_24%,transparent)]"
          inputMode="decimal"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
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
        <select
          className="h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm font-normal"
          value={rate}
          onChange={(event) => setRate(event.target.value)}
        >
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
        <div className="grid gap-2 text-sm">
          <div className="font-semibold">Result</div>
          <div className="flex justify-between border-b border-[var(--border)] py-2"><span>Taxable value</span><strong>₹{inr(result.taxable)}</strong></div>
          <div className="flex justify-between border-b border-[var(--border)] py-2"><span>CGST</span><strong>₹{inr(result.cgst)}</strong></div>
          <div className="flex justify-between border-b border-[var(--border)] py-2"><span>SGST</span><strong>₹{inr(result.sgst)}</strong></div>
          <div className="flex justify-between border-b border-[var(--border)] py-2"><span>IGST</span><strong>₹{inr(result.igst)}</strong></div>
          <div className="flex justify-between py-2 text-base"><span>Invoice total</span><strong>₹{inr(result.total)}</strong></div>
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Enter a valid amount.</p>
      )}
    </form>
  );
}
