import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { MarginCalculator } from "./calculator";

const FAQS = [
  {
    question: "What is the difference between margin and markup?",
    answer:
      "Margin is profit divided by selling price. Markup is profit divided by cost. Cost ₹80 and selling price ₹100 is profit ₹20, margin 20%, markup 25%."
  },
  {
    question: "How do I find the selling price for a target margin?",
    answer:
      "Selling price = cost ÷ (1 − margin%). For a 20% margin on cost ₹80, selling price is ₹100. Margin of 100% is not allowed because the divisor would be zero."
  },
  {
    question: "Is this a profit and loss statement?",
    answer:
      "No. It is line-item maths. Put a full month of revenue and expenses on the profit and loss Excel template if you need a statement."
  }
];

export const metadata: Metadata = {
  title: "Profit Margin Calculator — Margin vs Markup",
  description: "Free profit margin calculator. Margin and markup from cost and selling price, plus selling price from a target margin.",
  alternates: { canonical: "/tools/profit-margin-calculator" }
};

export default function ProfitMarginPage() {
  return (
    <ToolPageFrame
      crumb="Profit margin"
      title="Profit margin calculator"
      intro="Margin is profit on selling price. Markup is profit on cost. Sample: cost ₹80, selling price ₹100 → profit ₹20, margin 20%, markup 25%."
      slug="profit-margin-calculator"
      extra={
        <>
          <div className="prose mt-10">
            <p>
              For a month of revenue and expenses, download the{" "}
              <Link href="/templates/profit-and-loss-statement">profit and loss Excel template</Link>. This page is not a filed account.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Profit margin calculator"
        urlPath="/tools/profit-margin-calculator"
        description="Margin and markup from cost and selling price. Selling price from a target margin."
        faqs={FAQS}
      />
      <MarginCalculator />
    </ToolPageFrame>
  );
}
