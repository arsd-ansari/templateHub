"use client";

import { useMemo, useState } from "react";
import { CopyReset, ResultRow, fieldClass } from "@/components/tools/tool-ui";
import { calculateEmi } from "@/lib/emi-math";
import { formatInr, parseAmount } from "@/lib/money";

const DEFAULTS = { principal: "500000", rate: "10", tenure: "5", mode: "years" as const };

export function EmiCalculator() {
  const [principal, setPrincipal] = useState(DEFAULTS.principal);
  const [rate, setRate] = useState(DEFAULTS.rate);
  const [tenure, setTenure] = useState(DEFAULTS.tenure);
  const [mode, setMode] = useState<"years" | "months">(DEFAULTS.mode);

  const result = useMemo(() => {
    const p = parseAmount(principal);
    const r = parseAmount(rate);
    const t = parseAmount(tenure);
    if (p === null || r === null || t === null || t === 0) return null;
    const years = mode === "years" ? t : t / 12;
    return calculateEmi(p, r, years);
  }, [principal, rate, tenure, mode]);

  const copyText = result
    ? [
        `Loan: ₹${formatInr(Number(principal))}`,
        `Rate: ${rate}% a year`,
        `Tenure: ${result.months} months`,
        `EMI: ₹${formatInr(result.emi)}`,
        `Total payment: ₹${formatInr(result.totalPayment)}`,
        `Total interest: ₹${formatInr(result.totalInterest)}`,
        `First month interest: ₹${formatInr(result.firstInterest)}`,
        `First month principal: ₹${formatInr(result.firstPrincipal)}`,
        "Reducing-balance estimate. Not a bank quote."
      ].join("\n")
    : "";

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <label className="grid gap-2 text-sm font-semibold">
        Loan amount (₹)
        <input className={fieldClass} inputMode="decimal" value={principal} onChange={(event) => setPrincipal(event.target.value)} />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Annual interest rate (%)
        <input className={fieldClass} inputMode="decimal" value={rate} onChange={(event) => setRate(event.target.value)} />
      </label>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">Tenure</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="mode" checked={mode === "years"} onChange={() => setMode("years")} />
          Years
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="mode" checked={mode === "months"} onChange={() => setMode("months")} />
          Months
        </label>
      </fieldset>
      <label className="grid gap-2 text-sm font-semibold">
        {mode === "years" ? "Tenure (years)" : "Tenure (months)"}
        <input className={fieldClass} inputMode="decimal" value={tenure} onChange={(event) => setTenure(event.target.value)} />
      </label>
      {result ? (
        <div className="grid gap-2">
          <div className="text-sm font-semibold">Result</div>
          <ResultRow label="Monthly EMI" value={`₹${formatInr(result.emi)}`} strong />
          <ResultRow label="Number of months" value={String(result.months)} />
          <ResultRow label="Total payment" value={`₹${formatInr(result.totalPayment)}`} />
          <ResultRow label="Total interest" value={`₹${formatInr(result.totalInterest)}`} />
          <ResultRow label="First-month interest" value={`₹${formatInr(result.firstInterest)}`} />
          <ResultRow label="First-month principal" value={`₹${formatInr(result.firstPrincipal)}`} />
          <p className="text-sm text-[var(--muted-foreground)]">
            Reducing-balance formula. Sample: ₹5,00,000 at 10% for 5 years → EMI ₹10,623.52. This is not a bank sanction letter.
          </p>
          <CopyReset
            text={copyText}
            onReset={() => {
              setPrincipal(DEFAULTS.principal);
              setRate(DEFAULTS.rate);
              setTenure(DEFAULTS.tenure);
              setMode(DEFAULTS.mode);
            }}
          />
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Enter a valid loan amount, rate, and tenure.</p>
      )}
    </form>
  );
}
