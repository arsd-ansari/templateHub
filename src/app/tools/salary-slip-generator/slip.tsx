"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyReset, fieldClass } from "@/components/tools/tool-ui";
import { formatInr, parseAmount, round2 } from "@/lib/money";
import { SALARY_ASSUMPTIONS, calculateSalary } from "@/lib/salary-math";

const DEFAULTS = {
  company: "Sample Traders",
  companyAddress: "Pune, Maharashtra",
  employee: "A. Sharma",
  employeeId: "EMP-12",
  designation: "Accountant",
  month: "2026-12",
  basic: "15000",
  hra: "6000",
  other: "0",
  capPfWages: true,
  professionalTax: "200",
  tds: "0"
};

export function SalarySlip() {
  const [company, setCompany] = useState(DEFAULTS.company);
  const [companyAddress, setCompanyAddress] = useState(DEFAULTS.companyAddress);
  const [employee, setEmployee] = useState(DEFAULTS.employee);
  const [employeeId, setEmployeeId] = useState(DEFAULTS.employeeId);
  const [designation, setDesignation] = useState(DEFAULTS.designation);
  const [month, setMonth] = useState(DEFAULTS.month);
  const [basic, setBasic] = useState(DEFAULTS.basic);
  const [hra, setHra] = useState(DEFAULTS.hra);
  const [other, setOther] = useState(DEFAULTS.other);
  const [capPfWages, setCapPfWages] = useState(DEFAULTS.capPfWages);
  const [professionalTax, setProfessionalTax] = useState(DEFAULTS.professionalTax);
  const [tds, setTds] = useState(DEFAULTS.tds);

  const result = useMemo(() => {
    const b = parseAmount(basic);
    const h = parseAmount(hra);
    const o = parseAmount(other);
    const pt = parseAmount(professionalTax);
    const tax = parseAmount(tds);
    if (b === null || h === null || o === null || pt === null || tax === null) return null;
    const salary = calculateSalary({ basic: b, hra: h, other: o, capPfWages, professionalTax: pt });
    if (!salary) return null;
    const net = round2(salary.inHand - tax);
    return { ...salary, tds: tax, net };
  }, [basic, hra, other, capPfWages, professionalTax, tds]);

  const copyText = result
    ? [
        `Salary slip ${month} — ${employee}`,
        `Gross: ₹${formatInr(result.gross)}`,
        `Employee PF: ₹${formatInr(result.employeePf)}`,
        `Employee ESI: ₹${formatInr(result.employeeEsi)}`,
        `Professional tax: ₹${formatInr(result.professionalTax)}`,
        `TDS entered: ₹${formatInr(result.tds)}`,
        `Net: ₹${formatInr(result.net)}`,
        `Assumptions ${SALARY_ASSUMPTIONS.asOf}. TDS is typed, not computed. Not a filed payslip.`
      ].join("\n")
    : "";

  function reset() {
    setCompany(DEFAULTS.company);
    setCompanyAddress(DEFAULTS.companyAddress);
    setEmployee(DEFAULTS.employee);
    setEmployeeId(DEFAULTS.employeeId);
    setDesignation(DEFAULTS.designation);
    setMonth(DEFAULTS.month);
    setBasic(DEFAULTS.basic);
    setHra(DEFAULTS.hra);
    setOther(DEFAULTS.other);
    setCapPfWages(DEFAULTS.capPfWages);
    setProfessionalTax(DEFAULTS.professionalTax);
    setTds(DEFAULTS.tds);
  }

  return (
    <div className="mt-8 grid gap-8">
      <form className="no-print grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Company
            <input className={fieldClass} value={company} onChange={(event) => setCompany(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Company address
            <input className={fieldClass} value={companyAddress} onChange={(event) => setCompanyAddress(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Employee name
            <input className={fieldClass} value={employee} onChange={(event) => setEmployee(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Employee ID
            <input className={fieldClass} value={employeeId} onChange={(event) => setEmployeeId(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Designation
            <input className={fieldClass} value={designation} onChange={(event) => setDesignation(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Salary month
            <input className={fieldClass} type="month" value={month} onChange={(event) => setMonth(event.target.value)} />
          </label>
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
          <label className="grid gap-2 text-sm font-semibold">
            Professional tax (₹)
            <input className={fieldClass} inputMode="decimal" value={professionalTax} onChange={(event) => setProfessionalTax(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            TDS (₹) — type the payroll amount
            <input className={fieldClass} inputMode="decimal" value={tds} onChange={(event) => setTds(event.target.value)} />
          </label>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={capPfWages} onChange={(event) => setCapPfWages(event.target.checked)} />
          Cap PF wages at ₹{SALARY_ASSUMPTIONS.pfWageCeiling.toLocaleString("en-IN")}
        </label>
      </form>

      <article className="print-sheet rounded-lg border border-[var(--border)] bg-white p-6 text-black">
        <div className="border-b border-neutral-300 pb-4">
          <div className="text-xs font-semibold uppercase tracking-wide">Salary slip</div>
          <h2 className="mt-1 text-2xl font-bold">{company}</h2>
          <p className="text-sm">{companyAddress}</p>
          <p className="mt-2 text-sm">Month: <strong>{month}</strong></p>
        </div>
        <div className="mt-4 grid gap-1 text-sm sm:grid-cols-3">
          <div>Employee: <strong>{employee}</strong></div>
          <div>ID: <strong>{employeeId}</strong></div>
          <div>Designation: <strong>{designation}</strong></div>
        </div>
        {result ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-300">
                  <th className="py-2">Earnings</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-neutral-200"><td className="py-2">Basic</td><td className="py-2 text-right">₹{formatInr(Number(basic))}</td></tr>
                <tr className="border-b border-neutral-200"><td className="py-2">HRA</td><td className="py-2 text-right">₹{formatInr(Number(hra))}</td></tr>
                <tr className="border-b border-neutral-200"><td className="py-2">Other allowances</td><td className="py-2 text-right">₹{formatInr(Number(other))}</td></tr>
                <tr><td className="py-2 font-semibold">Gross</td><td className="py-2 text-right font-semibold">₹{formatInr(result.gross)}</td></tr>
              </tbody>
            </table>
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-300">
                  <th className="py-2">Deductions</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-neutral-200"><td className="py-2">Provident fund</td><td className="py-2 text-right">₹{formatInr(result.employeePf)}</td></tr>
                <tr className="border-b border-neutral-200"><td className="py-2">ESI</td><td className="py-2 text-right">₹{formatInr(result.employeeEsi)}</td></tr>
                <tr className="border-b border-neutral-200"><td className="py-2">Professional tax</td><td className="py-2 text-right">₹{formatInr(result.professionalTax)}</td></tr>
                <tr className="border-b border-neutral-200"><td className="py-2">TDS (entered)</td><td className="py-2 text-right">₹{formatInr(result.tds)}</td></tr>
                <tr><td className="py-2 font-semibold">Total deductions</td><td className="py-2 text-right font-semibold">₹{formatInr(round2(result.totalDeductions + result.tds))}</td></tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-4 text-sm">Enter valid rupee amounts.</p>
        )}
        {result ? (
          <p className="mt-6 text-lg font-semibold">Net salary payable: ₹{formatInr(result.net)}</p>
        ) : null}
        <p className="mt-6 text-xs text-neutral-600">
          Helper salary slip. PF {SALARY_ASSUMPTIONS.employeePfRatePct}% and ESI rates dated {SALARY_ASSUMPTIONS.asOf}. TDS is the amount you type — this page does not compute income tax. Not a filed payroll return.
        </p>
      </article>

      <div className="no-print flex flex-wrap gap-2">
        <Button type="button" onClick={() => window.print()}>
          Print / Save as PDF
        </Button>
        <CopyReset text={copyText} onReset={reset} />
      </div>
    </div>
  );
}
