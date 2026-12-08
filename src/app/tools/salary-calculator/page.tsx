import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { SALARY_ASSUMPTIONS } from "@/lib/salary-math";
import { SalaryCalculator } from "./calculator";

const FAQS = [
  {
    question: "Does this salary calculator compute TDS?",
    answer:
      "No. It only splits PF, ESI, and the professional tax you type. Income-tax TDS depends on regime, declarations, and the year. Confirm TDS with payroll or a CA."
  },
  {
    question: "What PF and ESI rates does it use?",
    answer: `Assumptions dated ${SALARY_ASSUMPTIONS.asOf}. Employee and employer PF are 12% of PF wages. You can cap PF wages at ₹15,000. ESI applies only when gross is ₹21,000 or less: employee 0.75%, employer 3.25%. Professional tax is an input because states differ.`
  },
  {
    question: "Is this a payslip?",
    answer:
      "No. Print a salary slip from the Excel template if you need a document for the employee or a bank. This page is an estimate of in-hand pay under the assumptions above."
  }
];

export const metadata: Metadata = {
  title: "Salary Calculator — PF, ESI, Professional Tax",
  description:
    "Free India salary calculator. Gross to in-hand with PF 12%, ESI if gross is ₹21,000 or less, and professional tax you enter. No TDS. Assumptions dated December 2026.",
  alternates: { canonical: "/tools/salary-calculator" }
};

export default function SalaryCalculatorPage() {
  return (
    <ToolPageFrame
      crumb="Salary calculator"
      title="Salary calculator"
      intro={`Gross to in-hand for a private-sector India sample. PF 12%, ESI only if gross is ₹${SALARY_ASSUMPTIONS.esiWageCeiling.toLocaleString("en-IN")} or less, professional tax as you enter it. No TDS. Assumptions dated ${SALARY_ASSUMPTIONS.asOf}.`}
      slug="salary-calculator"
      extra={
        <>
          <div className="prose mt-10">
            <h2>What this page assumes</h2>
            <ul>
              <li>Employee PF {SALARY_ASSUMPTIONS.employeePfRatePct}% and employer PF {SALARY_ASSUMPTIONS.employerPfRatePct}% of PF wages.</li>
              <li>Optional cap of PF wages at ₹{SALARY_ASSUMPTIONS.pfWageCeiling.toLocaleString("en-IN")}.</li>
              <li>
                ESI if gross is greater than ₹0 and not more than ₹{SALARY_ASSUMPTIONS.esiWageCeiling.toLocaleString("en-IN")}: employee{" "}
                {SALARY_ASSUMPTIONS.employeeEsiRatePct}%, employer {SALARY_ASSUMPTIONS.employerEsiRatePct}%.
              </li>
              <li>Professional tax is the amount you type. States set their own slabs.</li>
              <li>No income-tax TDS, no LWF, no bonus. Sample: basic ₹15,000 + HRA ₹6,000, PF capped, PT ₹200 → in hand ₹18,842.50.</li>
            </ul>
            <p>
              Copy payable days from the <Link href="/tools/attendance-calculator">attendance calculator</Link>, then print a{" "}
              <Link href="/templates/salary-slip-template">salary slip</Link>.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Salary calculator"
        urlPath="/tools/salary-calculator"
        description="India private-sector salary helper. PF, ESI, professional tax. No TDS. Not a payslip."
        faqs={FAQS}
      />
      <SalaryCalculator />
    </ToolPageFrame>
  );
}
