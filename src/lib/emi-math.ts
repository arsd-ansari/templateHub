import { round2 } from "@/lib/money";

export type EmiResult = {
  emi: number;
  months: number;
  totalPayment: number;
  totalInterest: number;
  firstInterest: number;
  firstPrincipal: number;
};

/** Reducing-balance EMI. annualRatePct is percent per year. tenureYears can be fractional. */
export function calculateEmi(principal: number, annualRatePct: number, tenureYears: number): EmiResult | null {
  if (!Number.isFinite(principal) || principal <= 0) return null;
  if (!Number.isFinite(annualRatePct) || annualRatePct < 0) return null;
  if (!Number.isFinite(tenureYears) || tenureYears <= 0) return null;
  const months = Math.round(tenureYears * 12);
  if (months < 1) return null;
  if (annualRatePct === 0) {
    const emi = round2(principal / months);
    return {
      emi,
      months,
      totalPayment: round2(emi * months),
      totalInterest: round2(emi * months - principal),
      firstInterest: 0,
      firstPrincipal: emi
    };
  }
  const r = annualRatePct / 12 / 100;
  const factor = (1 + r) ** months;
  const emi = round2((principal * r * factor) / (factor - 1));
  const totalPayment = round2(emi * months);
  const firstInterest = round2(principal * r);
  const firstPrincipal = round2(emi - firstInterest);
  return {
    emi,
    months,
    totalPayment,
    totalInterest: round2(totalPayment - principal),
    firstInterest,
    firstPrincipal
  };
}
