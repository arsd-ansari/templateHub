import { round2 } from "@/lib/money";

export type MarginResult = {
  profit: number;
  marginPct: number;
  markupPct: number;
};

export function calculateMargin(cost: number, sellingPrice: number): MarginResult | null {
  if (!Number.isFinite(cost) || cost < 0) return null;
  if (!Number.isFinite(sellingPrice) || sellingPrice < 0) return null;
  const profit = round2(sellingPrice - cost);
  const marginPct = sellingPrice === 0 ? 0 : round2((profit / sellingPrice) * 100);
  const markupPct = cost === 0 ? 0 : round2((profit / cost) * 100);
  return { profit, marginPct, markupPct };
}

export function sellingPriceFromMargin(cost: number, marginPct: number) {
  if (!Number.isFinite(cost) || cost < 0) return null;
  if (!Number.isFinite(marginPct) || marginPct >= 100) return null;
  return round2(cost / (1 - marginPct / 100));
}
