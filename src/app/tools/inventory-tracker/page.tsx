import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { InventoryTracker } from "./tracker";

const FAQS = [
  {
    question: "How is stock value calculated?",
    answer:
      "Stock value = quantity × cost. Sale value = quantity × selling price. Margin is profit on selling price (same as the profit margin calculator). Sample: 10 notebooks at cost ₹80 and list ₹100 → stock ₹800, margin 20%."
  },
  {
    question: "Where is the list stored?",
    answer: "Only in this browser. Nothing is uploaded. Reset restores the sample SKUs."
  },
  {
    question: "Is this a warehouse register?",
    answer: "No. It is a helper for a short SKU list. Put a full month of results on the profit and loss Excel template if you need a statement."
  }
];

export const metadata: Metadata = {
  title: "Inventory Tracker — Stock Value and Margin",
  description:
    "Free inventory tracker. Quantity, cost, and selling price to stock value and margin. Data stays on this device. Not a warehouse register.",
  alternates: { canonical: "/tools/inventory-tracker" }
};

export default function InventoryTrackerPage() {
  return (
    <ToolPageFrame
      crumb="Inventory tracker"
      title="Inventory tracker"
      intro="Quantity, cost, and selling price for each SKU. Stock value is qty × cost. Margin uses the same maths as the profit margin calculator. Sample: 10 notebooks at ₹80 cost / ₹100 list."
      slug="inventory-tracker"
      wide
      extra={
        <>
          <div className="prose mt-10">
            <p>
              Check one product on the <Link href="/tools/profit-margin-calculator">profit margin calculator</Link>. For a period result, use the{" "}
              <Link href="/templates/profit-and-loss-statement">profit and loss Excel template</Link>.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Inventory tracker"
        urlPath="/tools/inventory-tracker"
        description="Stock value and margin from quantity, cost, and selling price. Stays on this device."
        faqs={FAQS}
      />
      <InventoryTracker />
    </ToolPageFrame>
  );
}
