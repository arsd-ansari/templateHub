import { round2 } from "@/lib/money";

export type GstPlace = "intra" | "inter";

export type GstSplit = {
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  tax: number;
  total: number;
};

export function splitGst(amount: number, ratePct: number, place: GstPlace, inclusive: boolean): GstSplit | null {
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(ratePct) || ratePct < 0) return null;
  const taxable = inclusive ? round2((amount * 100) / (100 + ratePct)) : round2(amount);
  const tax = inclusive ? round2(amount - taxable) : round2((taxable * ratePct) / 100);
  if (place === "inter") {
    return { taxable, cgst: 0, sgst: 0, igst: tax, tax, total: round2(taxable + tax) };
  }
  const cgst = round2(tax / 2);
  const sgst = round2(tax - cgst);
  return { taxable, cgst, sgst, igst: 0, tax, total: round2(taxable + cgst + sgst) };
}

export function gstLine(qty: number, rate: number, ratePct: number, place: GstPlace) {
  if (!Number.isFinite(qty) || qty < 0 || !Number.isFinite(rate) || rate < 0) return null;
  return splitGst(round2(qty * rate), ratePct, place, false);
}

export function sumGstSplits(splits: GstSplit[]) {
  return {
    taxable: round2(splits.reduce((sum, row) => sum + row.taxable, 0)),
    cgst: round2(splits.reduce((sum, row) => sum + row.cgst, 0)),
    sgst: round2(splits.reduce((sum, row) => sum + row.sgst, 0)),
    igst: round2(splits.reduce((sum, row) => sum + row.igst, 0)),
    tax: round2(splits.reduce((sum, row) => sum + row.tax, 0)),
    total: round2(splits.reduce((sum, row) => sum + row.total, 0))
  };
}
