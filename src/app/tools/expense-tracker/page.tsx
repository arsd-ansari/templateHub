import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { ExpenseTracker } from "./tracker";

const FAQS = [
  {
    question: "Where is my expense data stored?",
    answer: "Only in this browser (local storage). Nothing is uploaded. Clearing site data or switching phones removes the list. Reset restores the sample: rent ₹15,000 + travel ₹500 + office ₹800 = ₹16,300."
  },
  {
    question: "Is this a Profit and Loss statement?",
    answer: "No. It totals expenses by category. Put revenue and costs on the profit and loss Excel template if you need a statement."
  },
  {
    question: "Can I keep a spreadsheet instead?",
    answer: "Yes. Download the business expense tracker Excel file if you want SUMIF totals you can email to a CA."
  }
];

export const metadata: Metadata = {
  title: "Expense Tracker — Category Totals in the Browser",
  description:
    "Free expense tracker. Log date, category, and amount in the browser. Totals by category. Data stays on this device. Not a filed account.",
  alternates: { canonical: "/tools/expense-tracker" }
};

export default function ExpenseTrackerPage() {
  return (
    <ToolPageFrame
      crumb="Expense tracker"
      title="Expense tracker"
      intro="Log expenses by category in the browser. Totals update as you type. Data stays on this device. Sample: rent ₹15,000, travel ₹500, office ₹800."
      slug="expense-tracker"
      wide
      extra={
        <>
          <div className="prose mt-10">
            <p>
              For a month of revenue and costs, use the{" "}
              <Link href="/templates/profit-and-loss-statement">profit and loss Excel template</Link> or the{" "}
              <Link href="/templates/business-expense-tracker">business expense tracker</Link>.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Expense tracker"
        urlPath="/tools/expense-tracker"
        description="Log expenses by category in the browser. Totals stay on this device. Not a filed account."
        faqs={FAQS}
      />
      <ExpenseTracker />
    </ToolPageFrame>
  );
}
