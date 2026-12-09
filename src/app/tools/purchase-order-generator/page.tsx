import type { Metadata } from "next";
import Link from "next/link";
import { GstLineDocument } from "@/components/tools/gst-line-doc";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";

const FAQS = [
  {
    question: "Is a purchase order a tax invoice?",
    answer:
      "No. A purchase order is your request to buy. The vendor's tax invoice comes later. Sample: 10 × ₹1,200 at 18% totals ₹14,160 including GST."
  },
  {
    question: "Who is the seller on this page?",
    answer: "The seller is the vendor you are ordering from. You are the buyer. When the goods arrive, keep their GST invoice — do not treat this PO as that invoice."
  },
  {
    question: "How do I download the purchase order?",
    answer: "Use Print / Save as PDF. There is no extra PDF library."
  }
];

export const metadata: Metadata = {
  title: "Purchase Order Generator — Print PO with GST",
  description:
    "Free purchase order generator for India. Fill vendor, buyer, and line items with CGST/SGST or IGST, then print. Not a tax invoice.",
  alternates: { canonical: "/tools/purchase-order-generator" }
};

export default function PurchaseOrderPage() {
  return (
    <ToolPageFrame
      crumb="Purchase order generator"
      title="Purchase order generator"
      intro="Fill a purchase order in the browser, then print or save as PDF. This is an order to a vendor, not a tax invoice. Sample: 10 × ₹1,200 at 18%."
      slug="purchase-order-generator"
      wide
      extra={
        <>
          <div className="prose mt-10">
            <p>
              When the vendor bills you, use their{" "}
              <Link href="/templates/gst-invoice-template">GST tax invoice</Link> or, if reverse charge applies,{" "}
              <Link href="/tools/rcm-decision">self invoice vs supplier bill</Link>.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Purchase order generator"
        urlPath="/tools/purchase-order-generator"
        description="Fill a purchase order with GST split and print. Not a tax invoice."
        faqs={FAQS}
      />
      <GstLineDocument
        config={{
          heading: "Purchase order",
          numberLabel: "PO number",
          defaultNumber: "PO-1001",
          extraLabel: "Delivery date",
          extraDefault: "2026-12-20",
          sellerRole: "Vendor",
          buyerRole: "Buyer",
          copyKind: "Purchase order",
          disclaimer:
            "This is a purchase order, not a GST tax invoice. Confirm GSTIN and HSN before you send it. Print or Save as PDF."
        }}
      />
    </ToolPageFrame>
  );
}
