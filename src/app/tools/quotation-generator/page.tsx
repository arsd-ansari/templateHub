import type { Metadata } from "next";
import Link from "next/link";
import { GstLineDocument } from "@/components/tools/gst-line-doc";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";

const FAQS = [
  {
    question: "Is a quotation a GST tax invoice?",
    answer:
      "No. A quotation is an offer. A tax invoice is raised after the sale. Sample line: 10 × ₹1,200 at 18% is taxable ₹12,000, CGST ₹1,080, SGST ₹1,080, total ₹14,160 — the same split as an invoice, but this page is labelled Quotation."
  },
  {
    question: "How do I download the quotation?",
    answer: "Use Print / Save as PDF. For a reusable spreadsheet after the customer accepts, use the GST invoice generator or the GST invoice Excel template."
  },
  {
    question: "Can I use this for reverse charge?",
    answer: "No. Reverse charge uses a self invoice or the supplier's RCM bill, not a quotation."
  }
];

export const metadata: Metadata = {
  title: "Quotation Generator — Print GST Quote",
  description:
    "Free GST quotation generator for India. Fill seller, buyer, and line items, then print or save as PDF. Not a tax invoice.",
  alternates: { canonical: "/tools/quotation-generator" }
};

export default function QuotationGeneratorPage() {
  return (
    <ToolPageFrame
      crumb="Quotation generator"
      title="Quotation generator"
      intro="Fill a GST quotation in the browser, then print or save as PDF. This is an offer, not a tax invoice. Sample: 10 × ₹1,200 at 18%."
      slug="quotation-generator"
      wide
      extra={
        <>
          <div className="prose mt-10">
            <p>
              When the buyer accepts, raise a{" "}
              <Link href="/tools/invoice-generator">GST tax invoice</Link> or download the{" "}
              <Link href="/templates/gst-invoice-template">GST invoice Excel template</Link>. Split a single amount with the{" "}
              <Link href="/tools/gst-calculator">GST calculator</Link>.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="Quotation generator"
        urlPath="/tools/quotation-generator"
        description="Fill a GST quotation in the browser and print. Not a tax invoice."
        faqs={FAQS}
      />
      <GstLineDocument
        config={{
          heading: "Quotation",
          numberLabel: "Quotation number",
          defaultNumber: "QT-1001",
          extraLabel: "Valid until",
          extraDefault: "2026-12-31",
          sellerRole: "Seller",
          buyerRole: "Quote to",
          copyKind: "Quotation",
          disclaimer:
            "This is a quotation, not a GST tax invoice. Confirm GSTIN and HSN before you send it. Print or Save as PDF."
        }}
      />
    </ToolPageFrame>
  );
}
