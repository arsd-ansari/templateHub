import { round2 } from "@/lib/money";

/** India private-sector helper. Not a payslip and not TDS. Assumptions dated Dec 2026. */
export const SALARY_ASSUMPTIONS = {
  asOf: "December 2026",
  employeePfRatePct: 12,
  employerPfRatePct: 12,
  pfWageCeiling: 15000,
  esiWageCeiling: 21000,
  employeeEsiRatePct: 0.75,
  employerEsiRatePct: 3.25
} as const;

export type SalaryInput = {
  basic: number;
  hra: number;
  other: number;
  capPfWages: boolean;
  professionalTax: number;
};

export type SalaryResult = {
  gross: number;
  pfWages: number;
  employeePf: number;
  employeeEsi: number;
  professionalTax: number;
  totalDeductions: number;
  inHand: number;
  employerPf: number;
  employerEsi: number;
  employerCost: number;
  esiApplies: boolean;
};

export function calculateSalary(input: SalaryInput): SalaryResult | null {
  const { basic, hra, other, capPfWages, professionalTax } = input;
  if ([basic, hra, other, professionalTax].some((n) => !Number.isFinite(n) || n < 0)) return null;
  const gross = round2(basic + hra + other);
  const pfWages = capPfWages ? Math.min(basic, SALARY_ASSUMPTIONS.pfWageCeiling) : basic;
  const employeePf = round2((pfWages * SALARY_ASSUMPTIONS.employeePfRatePct) / 100);
  const employerPf = round2((pfWages * SALARY_ASSUMPTIONS.employerPfRatePct) / 100);
  const esiApplies = gross > 0 && gross <= SALARY_ASSUMPTIONS.esiWageCeiling;
  const employeeEsi = esiApplies ? round2((gross * SALARY_ASSUMPTIONS.employeeEsiRatePct) / 100) : 0;
  const employerEsi = esiApplies ? round2((gross * SALARY_ASSUMPTIONS.employerEsiRatePct) / 100) : 0;
  const pt = round2(professionalTax);
  const totalDeductions = round2(employeePf + employeeEsi + pt);
  const inHand = round2(gross - totalDeductions);
  const employerCost = round2(gross + employerPf + employerEsi);
  return {
    gross,
    pfWages,
    employeePf,
    employeeEsi,
    professionalTax: pt,
    totalDeductions,
    inHand,
    employerPf,
    employerEsi,
    employerCost,
    esiApplies
  };
}
