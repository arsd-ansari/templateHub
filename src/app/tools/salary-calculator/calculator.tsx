"use client";

import { useMemo, useState } from "react";
import { CopyReset, ResultRow, fieldClass } from "@/components/tools/tool-ui";
import { formatInr, parseAmount } from "@/lib/money";
import { SALARY_ASSUMPTIONS, calculateSalary } from "@/lib/salary-math";

const DEFAULTS = { basic: "15000", hra: "6000", other: "0", capPfWages: true, professionalTax: "200" };

export function SalaryCalculator() {
  const [basic, setBasic] = useState(DEFAULTS.basic);
  const [hra, setHra] = useState(DEFAULTS.hra);
  const [other, setOther] = useState(DEFAULTS.other);
  const [capPfWages, setCapPfWages] = useState(DEFAULTS.capPfWages);
  const [professionalTax, setProfessionalTax] = useState(DEFAULTS.professionalTax);

  const result = useMemo(() => {
    const b = parseAmount(basic);
    const h = parseAmount(hra);
    const o = parseAmount(other);
    const pt = parseAmount(professionalTax);
    if (b === null || h === null || o === null || pt === null) return null;
    return calculateSalary({ basic: b, hra: h, other: o, capPfWages, professionalTax: pt });
  }, [basic, hra, other, capPfWages, professionalTax]);

  const copyText = result
    ? [
        `Gross: ₹${formatInr(result.gross)}`,
        `PF wages: ₹${formatInr(result.pfWages)}`,
        `Employee PF: ₹${formatInr(result.employeePf)}`,
        `Employee ESI: ₹${formatInr(result.employeeEsi)}`,
        `Professional tax: ₹${formatInr(result.professionalTax)}`,
        `In hand: ₹${formatInr(result.inHand)}`,
        `Employer PF: ₹${formatInr(result.employerPf)}`,
        `Employer ESI: ₹${formatInr(result.employerEsi)}`,
        `Employer cost: ₹${formatInr(result.employerCost)}`,
        `Assumptions: ${SALARY_ASSUMPTIONS.asOf}. No TDS. Not a payslip.`
      ].join("\n")
    : "";

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <label className="grid gap-2 text-sm font-semibold">
        Basic (₹)
        <input className={fieldClass} inputMode="decimal" value={basic} onChange={(event) => setBasic(event.target.value)} />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        HRA (₹)
        <input className={fieldClass} inputMode="decimal" value={hra} onChange={(event) => setHra(event.target.value)} />
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Other allowances (₹)
        <input className={fieldClass} inputMode="decimal" value={other} onChange={(event) => setOther(event.target.value)} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={capPfWages} onChange={(event) => setCapPfWages(event.target.checked)} />
        Cap PF wages at ₹{SALARY_ASSUMPTIONS.pfWageCeiling.toLocaleString("en-IN")} (common private-sector option)
      </label>
      <label className="grid gap-2 text-sm font-semibold">
        Professional tax (₹) — enter your state amount
        <input className={fieldClass} inputMode="decimal" value={professionalTax} onChange={(event) => setProfessionalTax(event.target.value)} />
      </label>
      {result ? (
        <div className="grid gap-2">
          <div className="text-sm font-semibold">Result</div>
          <ResultRow label="Gross" value={`₹${formatInr(result.gross)}`} />
          <ResultRow label="PF wages" value={`₹${formatInr(result.pfWages)}`} />
          <ResultRow label="Employee PF (12%)" value={`₹${formatInr(result.employeePf)}`} />
          <ResultRow
            label={result.esiApplies ? "Employee ESI (0.75%)" : "Employee ESI (gross over ₹21,000)"}
            value={`₹${formatInr(result.employeeEsi)}`}
          />
          <ResultRow label="Professional tax" value={`₹${formatInr(result.professionalTax)}`} />
          <ResultRow label="Total deductions" value={`₹${formatInr(result.totalDeductions)}`} />
          <ResultRow label="In hand" value={`₹${formatInr(result.inHand)}`} strong />
          <ResultRow label="Employer PF (12%)" value={`₹${formatInr(result.employerPf)}`} />
          <ResultRow label="Employer ESI (3.25%)" value={`₹${formatInr(result.employerEsi)}`} />
          <ResultRow label="Employer cost" value={`₹${formatInr(result.employerCost)}`} />
          <p className="text-sm text-[var(--muted-foreground)]">
            Assumptions dated {SALARY_ASSUMPTIONS.asOf}. This page does not compute TDS or income tax. It is not a payslip and not a filed return.
          </p>
          <CopyReset
            text={copyText}
            onReset={() => {
              setBasic(DEFAULTS.basic);
              setHra(DEFAULTS.hra);
              setOther(DEFAULTS.other);
              setCapPfWages(DEFAULTS.capPfWages);
              setProfessionalTax(DEFAULTS.professionalTax);
            }}
          />
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Enter valid rupee amounts.</p>
      )}
    </form>
  );
}
