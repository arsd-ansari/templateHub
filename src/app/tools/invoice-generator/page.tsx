import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { InvoiceGenerator } from "./invoice";

const FAQS = [
  {
    question: "Does this GST invoice include the mandatory fields?",
    answer:
      "The print layout has GSTIN, invoice number, date, place of supply, HSN/SAC, taxable value, and CGST/SGST or IGST. Confirm every field against CGST Rule 46 before you send the PDF. Sample line: 10 × ₹1,200 at 18% is taxable ₹12,000, CGST ₹1,080, SGST ₹1,080, total ₹14,160."
  },
  {
    question: "How do I download the invoice?",
    answer:
      "Use Print / Save as PDF in your browser. There is no extra PDF library. For a reusable Excel file, download the GST invoice template."
  },
  {
    question: "Can I use this for reverse charge?",
    answer:
      "No. This is a normal tax invoice where the seller charges GST. For an unregistered supplier under reverse charge, use the RCM self invoice template. If you are unsure, use the self invoice vs supplier bill helper."
  }
];

export const metadata: Metadata = {
  title: "GST Invoice Generator — Print Tax Invoice",
  description:
    "Free GST invoice generator for India. Fill seller, buyer, and line items in the browser, then print or save as PDF. Intra-state CGST + SGST or inter-state IGST.",
  alternates: { canonical: "/tools/invoice-generator" }
};

export default function InvoiceGeneratorPage() {
  return (
    <ToolPageFrame
      crumb="GST invoice generator"
      title="GST invoice generator"
      intro="Fill a GST tax invoice in the browser, then print or save as PDF. Intra-state sales split CGST and SGST. Inter-state sales charge IGST. Sample: 10 × ₹1,200 at 18%."
      slug="invoice-generator"
      wide
      extra={
        <>
          <div className="prose mt-10">
            <p>
              Need a spreadsheet you can reuse every month? Download the{" "}
              <Link href="/templates/gst-invoice-template">GST invoice Excel template</Link>. Split a single amount with the{" "}
              <Link href="/tools/gst-calculator">GST calculator</Link>. Reverse charge is a different document — start at{" "}
              <Link href="/tools/rcm-decision">self invoice vs supplier bill</Link>.
            </p>
            <p>This generator is a helper. It is not a filed GST return and it does not upload anything to the GST portal.</p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="GST invoice generator"
        urlPath="/tools/invoice-generator"
        description="Fill a GST tax invoice in the browser and print or save as PDF. Not a GST return."
        faqs={FAQS}
      />
      <InvoiceGenerator />
    </ToolPageFrame>
  );
}
