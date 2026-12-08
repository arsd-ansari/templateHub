import type { Metadata } from "next";
import Link from "next/link";
import { ToolFaqs, ToolJsonLd, ToolPageFrame } from "@/components/tools/tool-page";
import { GstCalculator } from "./calculator";

const FAQS = [
  {
    question: "How does this GST calculator split CGST and SGST?",
    answer:
      "For an intra-state sale the tax is halved: 18% becomes CGST 9% and SGST 9%. For an inter-state sale the full rate is IGST. Paise are rounded to two decimals."
  },
  {
    question: "Can I enter a total that already includes GST?",
    answer:
      "Yes. Choose Inclusive of GST. The tool backs out the taxable value first, then splits the tax. Sample: ₹118 inclusive at 18% is taxable ₹100 plus CGST ₹9 and SGST ₹9."
  },
  {
    question: "Is this a GSTR-3B or a filed return?",
    answer:
      "No. It is a browser helper. Month-end GSTR-3B and ITC working papers are in the ₹299 GST pack. Confirm the rate and place of supply with your CA before you invoice."
  }
];

export const metadata: Metadata = {
  title: "GST Calculator — CGST, SGST, IGST Split",
  description:
    "Free GST calculator for India. Split CGST and SGST for an intra-state sale, or IGST for an inter-state sale. Works with tax-inclusive amounts.",
  alternates: { canonical: "/tools/gst-calculator" }
};

export default function GstCalculatorPage() {
  return (
    <ToolPageFrame
      crumb="GST calculator"
      title="GST split calculator"
      intro="Enter the amount and the GST rate. Intra-state sales split the tax into CGST and SGST. Inter-state sales charge one IGST at the full rate. Sample default: GTA freight ₹18,500 at 5%."
      slug="gst-calculator"
      extra={
        <>
          <div className="prose mt-10">
            <h2>How the split works</h2>
            <p>
              For an 18% intra-state line, CGST is 9% and SGST is 9%. For the same line sold to another state, IGST is 18%. GTA freight that is under reverse charge often uses 5% — that is the sample on this page.
            </p>
            <p>
              If you already have a total that includes GST, choose “Inclusive of GST”. The tool backs out the taxable value first, then splits the tax.
            </p>
            <h2>Next step</h2>
            <p>
              Put the same numbers on a <Link href="/templates/gst-invoice-template">GST tax invoice</Link> for a normal sale, or on an{" "}
              <Link href="/templates/self-invoice-rcm-template">RCM self invoice</Link> when you pay the tax. Fill a print invoice with the{" "}
              <Link href="/tools/invoice-generator">GST invoice generator</Link>. Not sure which document you need? Use{" "}
              <Link href="/tools/rcm-decision">self invoice vs supplier bill</Link>.
            </p>
            <p>
              Month-end GSTR-3B and ITC working papers are in the <Link href="/pack/gst-compliance">₹299 GST pack</Link>. This calculator is free and is not a return.
            </p>
          </div>
          <ToolFaqs faqs={FAQS} />
        </>
      }
    >
      <ToolJsonLd
        name="GST split calculator"
        urlPath="/tools/gst-calculator"
        description="Split CGST, SGST, or IGST for an Indian GST amount. Inclusive and exclusive."
        faqs={FAQS}
      />
      <GstCalculator />
    </ToolPageFrame>
  );
}
