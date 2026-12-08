import type { ToolRegion } from "@/constants/locale";

export const TOOL_CATEGORIES = [
  {
    slug: "gst",
    name: "GST & tax",
    description: "India GST split, reverse charge, and related helpers. Not a filed return."
  },
  {
    slug: "finance",
    name: "Finance calculators",
    description: "EMI, interest, margin, discount, and savings maths. No sign-up."
  },
  {
    slug: "business",
    name: "Business documents",
    description: "Invoices, quotations, purchase orders, and receipts you fill in the browser."
  },
  {
    slug: "hr",
    name: "HR & payroll",
    description: "Salary, PF, ESI, attendance, and leave calculators for Indian payroll."
  },
  {
    slug: "inventory",
    name: "Inventory",
    description: "Stock, purchase register, and product profit helpers."
  },
  {
    slug: "productivity",
    name: "Personal productivity",
    description: "Budgets, planners, and study tools."
  }
] as const;

export type ToolCategorySlug = (typeof TOOL_CATEGORIES)[number]["slug"];
export type ToolStatus = "live" | "next";

export type CatalogTool = {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: ToolCategorySlug;
  status: ToolStatus;
  region: ToolRegion;
  relatedTemplates: string[];
};

export const TOOLS: CatalogTool[] = [
  {
    slug: "gst-calculator",
    href: "/tools/gst-calculator",
    title: "GST split calculator",
    description:
      "Split CGST and SGST for an intra-state sale, or IGST for an inter-state sale. Works with tax-inclusive amounts.",
    category: "gst",
    status: "live",
    region: "IN",
    relatedTemplates: ["gst-invoice-template", "self-invoice-rcm-template"]
  },
  {
    slug: "rcm-decision",
    href: "/tools/rcm-decision",
    title: "Self invoice vs supplier bill",
    description:
      "Two questions. See whether you need a self invoice, the supplier's RCM bill, a normal GST invoice, or a URD purchase bill.",
    category: "gst",
    status: "live",
    region: "IN",
    relatedTemplates: ["self-invoice-rcm-template", "rcm-bill-format", "urd-purchase-bill-format"]
  },
  {
    slug: "emi-calculator",
    href: "/tools/emi-calculator",
    title: "EMI calculator",
    description: "Monthly EMI from loan amount, interest rate, and tenure. India rupee sample.",
    category: "finance",
    status: "live",
    region: "GLOBAL",
    relatedTemplates: []
  },
  {
    slug: "profit-margin-calculator",
    href: "/tools/profit-margin-calculator",
    title: "Profit margin calculator",
    description: "Margin and markup from cost and selling price.",
    category: "finance",
    status: "live",
    region: "GLOBAL",
    relatedTemplates: ["profit-and-loss-statement"]
  },
  {
    slug: "invoice-generator",
    href: "/tools/invoice-generator",
    title: "GST invoice generator",
    description: "Fill a GST tax invoice in the browser, then print or save as PDF. Intra-state CGST + SGST or inter-state IGST.",
    category: "business",
    status: "live",
    region: "IN",
    relatedTemplates: ["gst-invoice-template"]
  },
  {
    slug: "salary-calculator",
    href: "/tools/salary-calculator",
    title: "Salary calculator",
    description: "Gross to net with common Indian deductions. Assumptions shown on the page.",
    category: "hr",
    status: "live",
    region: "IN",
    relatedTemplates: ["salary-slip-template"]
  },
  {
    slug: "attendance-calculator",
    href: "/tools/attendance-calculator",
    title: "Attendance calculator",
    description: "Present days, leave, and payable days for a month.",
    category: "hr",
    status: "live",
    region: "GLOBAL",
    relatedTemplates: ["salary-slip-template"]
  }
];
