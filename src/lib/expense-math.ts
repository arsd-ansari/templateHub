import { round2 } from "@/lib/money";

export const EXPENSE_CATEGORIES = [
  "Rent",
  "Utilities",
  "Salaries",
  "Materials",
  "Marketing",
  "Travel",
  "Office",
  "Software",
  "Tax",
  "Miscellaneous"
] as const;

export type ExpenseRow = {
  category: string;
  amount: number;
};

export function summarizeExpenses(rows: ExpenseRow[]) {
  const valid = rows.filter((row) => Number.isFinite(row.amount) && row.amount >= 0);
  const total = round2(valid.reduce((sum, row) => sum + row.amount, 0));
  const map = new Map<string, number>();
  for (const row of valid) {
    const key = row.category.trim() || "Miscellaneous";
    map.set(key, round2((map.get(key) || 0) + row.amount));
  }
  const byCategory = [...map.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      pct: total === 0 ? 0 : round2((amount / total) * 100)
    }))
    .sort((a, b) => b.amount - a.amount);
  return { total, count: valid.length, byCategory };
}
