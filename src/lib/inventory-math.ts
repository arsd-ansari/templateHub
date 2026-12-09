import { calculateMargin } from "@/lib/margin-math";
import { round2 } from "@/lib/money";

export type InventoryInput = {
  qty: number;
  cost: number;
  selling: number;
};

export type InventoryLine = {
  stockValue: number;
  saleValue: number;
  profit: number;
  marginPct: number;
};

export function inventoryLine(input: InventoryInput): InventoryLine | null {
  const { qty, cost, selling } = input;
  if ([qty, cost, selling].some((n) => !Number.isFinite(n) || n < 0)) return null;
  const stockValue = round2(qty * cost);
  const saleValue = round2(qty * selling);
  const profit = round2(saleValue - stockValue);
  const margin = calculateMargin(cost, selling);
  return {
    stockValue,
    saleValue,
    profit,
    marginPct: margin ? margin.marginPct : 0
  };
}

export function summarizeInventory(rows: InventoryInput[]) {
  const lines = rows.map((row) => inventoryLine(row));
  if (lines.some((line) => !line)) return null;
  const ready = lines as InventoryLine[];
  return {
    stockValue: round2(ready.reduce((sum, row) => sum + row.stockValue, 0)),
    saleValue: round2(ready.reduce((sum, row) => sum + row.saleValue, 0)),
    profit: round2(ready.reduce((sum, row) => sum + row.profit, 0)),
    skuCount: ready.length
  };
}
