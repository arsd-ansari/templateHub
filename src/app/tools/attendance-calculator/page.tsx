import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { AttendanceCalculator } from "./calculator";

const FAQS = [
  {
    question: "How are working days and payable days counted?",
    answer:
      "Working days = calendar days − weekly offs − holidays. Payable days = present + paid leave. Unpaid leave is counted in the register but does not add to payable days. Sample: 30 calendar, 4 offs, 2 holidays, 20 present, 2 paid leave, 1 unpaid → 24 working, 22 payable, 1 unaccounted."
  },
  {
    question: "How is payable salary calculated?",
    answer:
      "If you enter a monthly salary, payable salary = monthly salary × payable days ÷ working days. Sample salary ₹30,000 → ₹27,500. This is a simple prorata. Some employers pay calendar-day prorata instead."
  },
  {
    question: "Is this a payroll register?",
    answer: "No. It checks one person for one month. Put the payable days on a salary slip if you need a document."
  }
];

export const metadata: Metadata = {
  title: "Attendance Calculator — Payable Days and Salary",
  description:
    "Free attendance calculator. Working days, payable days, attendance %, and optional prorata salary from present days and leave.",
  alternates: { canonical: "/tools/attendance-calculator" }
};

export default function AttendanceCalculatorPage() {
  return (
    <ToolPageFrame
      crumb="Attendance calculator"
      title="Attendance calculator"
      intro="Working days, payable days, and optional prorata salary for one month. Sample: 30 calendar days, 4 weekly offs, 2 holidays, 20 present, 2 paid leave."
      slug="attendance-calculator"
      extra={
        <>
          <div className="prose mt-10">
            <p>
              Use the payable days on the <Link href="/tools/salary-calculator">salary calculator</Link> or the{" "}
              <Link href="/templates/salary-slip-template">salary slip template</Link>. This page is not a filed attendance register.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Attendance calculator"
        urlPath="/tools/attendance-calculator"
        description="Present days, leave, payable days, and optional prorata salary for one month."
        faqs={FAQS}
      />
      <AttendanceCalculator />
    </ToolPageFrame>
  );
}
