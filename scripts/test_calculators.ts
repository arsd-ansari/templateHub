/**
 * Critical calculator checks. Run: npx tsx scripts/test_calculators.ts
 */
import { calculateAttendance } from "../src/lib/attendance-math";
import { calculateEmi } from "../src/lib/emi-math";
import { summarizeExpenses } from "../src/lib/expense-math";
import { gstLine, splitGst, sumGstSplits } from "../src/lib/gst-math";
import { inventoryLine, summarizeInventory } from "../src/lib/inventory-math";
import { calculateMargin, sellingPriceFromMargin } from "../src/lib/margin-math";
import { amountInWordsInr, round2 } from "../src/lib/money";
import { calculateSalary } from "../src/lib/salary-math";

let failed = 0;

function assertEqual(label: string, actual: number, expected: number) {
  if (actual !== expected) {
    failed += 1;
    console.error(`FAIL ${label}: got ${actual}, expected ${expected}`);
  } else {
    console.log(`ok ${label}`);
  }
}

function assertTrue(label: string, value: boolean) {
  if (!value) {
    failed += 1;
    console.error(`FAIL ${label}`);
  } else {
    console.log(`ok ${label}`);
  }
}

const gta = splitGst(18500, 5, "intra", false);
assertTrue("GTA 5% exists", Boolean(gta));
if (gta) {
  assertEqual("GTA taxable", gta.taxable, 18500);
  assertEqual("GTA CGST", gta.cgst, 462.5);
  assertEqual("GTA SGST", gta.sgst, 462.5);
  assertEqual("GTA IGST", gta.igst, 0);
  assertEqual("GTA total", gta.total, 19425);
}

const incl = splitGst(118, 18, "intra", true);
assertTrue("Inclusive 18% exists", Boolean(incl));
if (incl) {
  assertEqual("Inclusive taxable", incl.taxable, 100);
  assertEqual("Inclusive CGST", incl.cgst, 9);
  assertEqual("Inclusive total", incl.total, 118);
}

const inter = splitGst(10000, 18, "inter", false);
assertTrue("IGST exists", Boolean(inter));
if (inter) {
  assertEqual("IGST amount", inter.igst, 1800);
  assertEqual("IGST CGST", inter.cgst, 0);
  assertEqual("IGST total", inter.total, 11800);
}

const emi = calculateEmi(500000, 10, 5);
assertTrue("EMI exists", Boolean(emi));
if (emi) {
  assertEqual("EMI months", emi.months, 60);
  assertEqual("EMI monthly", emi.emi, 10623.52);
  assertEqual("EMI first interest", emi.firstInterest, 4166.67);
}

const zeroRate = calculateEmi(120000, 0, 1);
assertTrue("Zero-rate EMI exists", Boolean(zeroRate));
if (zeroRate) {
  assertEqual("Zero-rate EMI", zeroRate.emi, 10000);
  assertEqual("Zero-rate interest", zeroRate.totalInterest, 0);
}

const margin = calculateMargin(80, 100);
assertTrue("Margin exists", Boolean(margin));
if (margin) {
  assertEqual("Profit", margin.profit, 20);
  assertEqual("Margin %", margin.marginPct, 20);
  assertEqual("Markup %", margin.markupPct, 25);
}
assertEqual("SP from 20% margin", sellingPriceFromMargin(80, 20) ?? -1, 100);

const salary = calculateSalary({
  basic: 15000,
  hra: 6000,
  other: 0,
  capPfWages: true,
  professionalTax: 200
});
assertTrue("Salary exists", Boolean(salary));
if (salary) {
  assertEqual("Gross", salary.gross, 21000);
  assertEqual("PF wages", salary.pfWages, 15000);
  assertEqual("Employee PF", salary.employeePf, 1800);
  assertEqual("Employee ESI", salary.employeeEsi, 157.5);
  assertEqual("In hand", salary.inHand, 18842.5);
  assertEqual("Employer ESI", salary.employerEsi, 682.5);
}

const overEsi = calculateSalary({
  basic: 20000,
  hra: 2000,
  other: 0,
  capPfWages: true,
  professionalTax: 200
});
assertTrue("Over ESI ceiling exists", Boolean(overEsi));
if (overEsi) {
  assertEqual("ESI off", overEsi.employeeEsi, 0);
  assertEqual("Gross over ceiling", overEsi.gross, 22000);
}

const attendance = calculateAttendance({
  calendarDays: 30,
  weeklyOffs: 4,
  holidays: 2,
  present: 20,
  paidLeave: 2,
  unpaidLeave: 1,
  monthlySalary: 30000
});
assertTrue("Attendance exists", Boolean(attendance));
if (attendance) {
  assertEqual("Working days", attendance.workingDays, 24);
  assertEqual("Payable days", attendance.payableDays, 22);
  assertEqual("Unaccounted", attendance.unaccounted, 1);
  assertEqual("Attendance %", attendance.attendancePct, 83.33);
  assertEqual("Payable salary", attendance.payableSalary ?? -1, 27500);
}

const invoiceLine = splitGst(round2(10 * 1200), 18, "intra", false);
assertTrue("Invoice line exists", Boolean(invoiceLine));
if (invoiceLine) {
  assertEqual("Invoice taxable", invoiceLine.taxable, 12000);
  assertEqual("Invoice CGST", invoiceLine.cgst, 1080);
  assertEqual("Invoice SGST", invoiceLine.sgst, 1080);
  assertEqual("Invoice total", invoiceLine.total, 14160);
}

assertTrue("Words 118", amountInWordsInr(118) === "Rupees One Hundred Eighteen only");
assertTrue("Words 14160", amountInWordsInr(14160) === "Rupees Fourteen Thousand One Hundred Sixty only");
assertTrue(
  "Words 10623.52",
  amountInWordsInr(10623.52) === "Rupees Ten Thousand Six Hundred Twenty Three and Fifty Two Paise only"
);
assertTrue("Words zero", amountInWordsInr(0) === "Rupees Zero only");

const quoteLine = gstLine(10, 1200, 18, "intra");
assertTrue("Quote line exists", Boolean(quoteLine));
if (quoteLine) {
  assertEqual("Quote total", quoteLine.total, 14160);
  const summed = sumGstSplits([quoteLine]);
  assertEqual("Quote sum total", summed.total, 14160);
}

const expenses = summarizeExpenses([
  { category: "Rent", amount: 15000 },
  { category: "Travel", amount: 500 },
  { category: "Office", amount: 800 }
]);
assertEqual("Expense total", expenses.total, 16300);
assertEqual("Expense count", expenses.count, 3);
assertEqual("Rent share", expenses.byCategory[0].pct, 92.02);

const inv = inventoryLine({ qty: 10, cost: 80, selling: 100 });
assertTrue("Inventory line exists", Boolean(inv));
if (inv) {
  assertEqual("Stock value", inv.stockValue, 800);
  assertEqual("Sale value", inv.saleValue, 1000);
  assertEqual("Inventory profit", inv.profit, 200);
  assertEqual("Inventory margin", inv.marginPct, 20);
}
const invSum = summarizeInventory([
  { qty: 10, cost: 80, selling: 100 },
  { qty: 5, cost: 40, selling: 60 }
]);
assertTrue("Inventory summary exists", Boolean(invSum));
if (invSum) {
  assertEqual("Inventory stock total", invSum.stockValue, 1000);
  assertEqual("Inventory sale total", invSum.saleValue, 1300);
}

const slip = calculateSalary({
  basic: 15000,
  hra: 6000,
  other: 0,
  capPfWages: true,
  professionalTax: 200
});
assertTrue("Slip salary exists", Boolean(slip));
if (slip) {
  assertEqual("Slip net with TDS 500", round2(slip.inHand - 500), 18342.5);
}

if (failed > 0) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log("\nAll calculator checks passed.");
