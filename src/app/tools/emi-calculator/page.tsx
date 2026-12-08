import type { Metadata } from "next";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { EmiCalculator } from "./calculator";

const FAQS = [
  {
    question: "How is EMI calculated here?",
    answer:
      "Reducing-balance EMI. Monthly rate is annual rate ÷ 12. EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1). Sample: ₹5,00,000 at 10% for 5 years (60 months) is ₹10,623.52 a month. First-month interest is ₹4,166.67."
  },
  {
    question: "What if the interest rate is 0%?",
    answer: "EMI is principal divided by the number of months. A ₹1,20,000 loan over 12 months is ₹10,000 a month and interest is ₹0."
  },
  {
    question: "Is this a bank quote?",
    answer:
      "No. Banks may add processing fees, round differently, or use a different day-count. Use this to check the arithmetic, then confirm with the lender."
  }
];

export const metadata: Metadata = {
  title: "EMI Calculator — Monthly Loan Payment",
  description:
    "Free EMI calculator. Monthly instalment from loan amount, interest rate, and tenure. Reducing-balance formula. India rupee sample.",
  alternates: { canonical: "/tools/emi-calculator" }
};

export default function EmiCalculatorPage() {
  return (
    <ToolPageFrame
      crumb="EMI calculator"
      title="EMI calculator"
      intro="Monthly EMI from loan amount, annual interest rate, and tenure. Reducing-balance formula. Sample: ₹5,00,000 at 10% for 5 years."
      slug="emi-calculator"
      extra={<ToolFaqs faqs={FAQS} />}
    >
      <ToolJsonLd
        name="EMI calculator"
        urlPath="/tools/emi-calculator"
        description="Monthly EMI from principal, annual rate, and tenure. Reducing-balance. Not a bank quote."
        faqs={FAQS}
      />
      <EmiCalculator />
    </ToolPageFrame>
  );
}
