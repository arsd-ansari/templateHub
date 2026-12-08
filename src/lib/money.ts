export function round2(n: number) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function formatInr(n: number) {
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function parseAmount(value: string) {
  const trimmed = value.trim();
  if (trimmed === "") return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function parseCount(value: string) {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  return Number(trimmed);
}

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
const TEENS = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function underThousand(n: number): string {
  if (n <= 0) return "";
  if (n >= 1000) {
    return [underThousand(Math.floor(n / 1000)), "Thousand", underThousand(n % 1000)].filter(Boolean).join(" ");
  }
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundred) parts.push(`${ONES[hundred]} Hundred`);
  if (rest === 0) return parts.join(" ");
  if (rest < 10) parts.push(ONES[rest]);
  else if (rest < 20) parts.push(TEENS[rest - 10]);
  else {
    const ten = Math.floor(rest / 10);
    const one = rest % 10;
    parts.push(one ? `${TENS[ten]} ${ONES[one]}` : TENS[ten]);
  }
  return parts.join(" ");
}

function rupeesToWords(n: number): string {
  if (n === 0) return "Zero";
  const crore = Math.floor(n / 10_000_000);
  const afterCrore = n % 10_000_000;
  const lakh = Math.floor(afterCrore / 100_000);
  const afterLakh = afterCrore % 100_000;
  const thousand = Math.floor(afterLakh / 1000);
  const rest = afterLakh % 1000;
  const parts: string[] = [];
  if (crore) parts.push(`${underThousand(crore)} Crore`);
  if (lakh) parts.push(`${underThousand(lakh)} Lakh`);
  if (thousand) parts.push(`${underThousand(thousand)} Thousand`);
  if (rest) parts.push(underThousand(rest));
  return parts.join(" ");
}

/** Indian rupee amount in words, including paise. */
export function amountInWordsInr(amount: number) {
  if (!Number.isFinite(amount) || amount < 0) return "";
  const rounded = round2(amount);
  const rupees = Math.floor(rounded);
  const paise = Math.round((rounded - rupees) * 100);
  if (rupees === 0 && paise === 0) return "Rupees Zero only";
  const rupeePart = rupees === 0 ? "Rupees Zero" : `Rupees ${rupeesToWords(rupees)}`;
  if (paise === 0) return `${rupeePart} only`;
  return `${rupeePart} and ${underThousand(paise)} Paise only`;
}
