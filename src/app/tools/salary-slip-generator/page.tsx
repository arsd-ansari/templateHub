import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { SALARY_ASSUMPTIONS } from "@/lib/salary-math";
import { SalarySlip } from "./slip";

const FAQS = [
  {
    question: "Does this salary slip compute TDS?",
    answer:
      "No. Type the TDS amount from payroll if you have one. PF 12% and ESI (if gross is ₹21,000 or less) follow the December 2026 assumptions. Sample: basic ₹15,000 + HRA ₹6,000, PF capped, PT ₹200, TDS ₹0 → net ₹18,842.50."
  },
  {
    question: "Is this a legal payslip?",
    answer: "It is a print helper. Confirm names, PF, ESI, and any TDS with payroll or a CA before you give it to an employee or a bank."
  },
  {
    question: "Can I keep a spreadsheet instead?",
    answer: "Yes. Download the salary slip Excel template if you need a file you reuse every month."
  }
];

export const metadata: Metadata = {
  title: "Salary Slip Generator — Print Payslip (India)",
  description:
    "Free salary slip generator. Print a monthly payslip with basic, HRA, PF, ESI, and professional tax. TDS is typed, not computed. Assumptions dated December 2026.",
  alternates: { canonical: "/tools/salary-slip-generator" }
};

export default function SalarySlipPage() {
  return (
    <ToolPageFrame
      crumb="Salary slip generator"
      title="Salary slip generator"
      intro={`Print a monthly salary slip. PF ${SALARY_ASSUMPTIONS.employeePfRatePct}%, ESI only if gross is ₹${SALARY_ASSUMPTIONS.esiWageCeiling.toLocaleString("en-IN")} or less, professional tax and TDS as you type. Assumptions dated ${SALARY_ASSUMPTIONS.asOf}.`}
      slug="salary-slip-generator"
      wide
      extra={
        <>
          <div className="prose mt-10">
            <p>
              Check the numbers first on the <Link href="/tools/salary-calculator">salary calculator</Link> and{" "}
              <Link href="/tools/attendance-calculator">attendance calculator</Link>. For a reusable spreadsheet, download the{" "}
              <Link href="/templates/salary-slip-template">salary slip Excel template</Link>.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Salary slip generator"
        urlPath="/tools/salary-slip-generator"
        description="Print a monthly salary slip. PF and ESI helper. TDS typed, not computed. Not a filed payslip."
        faqs={FAQS}
      />
      <SalarySlip />
    </ToolPageFrame>
  );
}
