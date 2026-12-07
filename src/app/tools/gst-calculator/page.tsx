import type { Metadata } from "next";
import Link from "next/link";
import { PackCta } from "@/components/pack/pack-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/constants/site";
import { GstCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "GST Calculator — CGST, SGST, IGST Split",
  description:
    "Free GST calculator for India. Split CGST and SGST for an intra-state sale, or IGST for an inter-state sale. Works with tax-inclusive amounts.",
  alternates: { canonical: "/tools/gst-calculator" }
};

export default function GstCalculatorPage() {
  return (
    <div className="container max-w-3xl py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "GST split calculator",
          url: `${SITE_URL}/tools/gst-calculator`,
          applicationCategory: "FinanceApplication",
          offers: { "@type": "Offer", price: 0, priceCurrency: "INR" }
        }}
      />
      <p className="text-sm text-[var(--muted-foreground)]">
        <Link href="/">Home</Link> / <Link href="/tools">Tools</Link> / GST calculator
      </p>
      <h1 className="mt-4 text-4xl font-bold leading-tight">GST split calculator</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--muted-foreground)]">
        Enter the amount and the GST rate. Intra-state sales split the tax into CGST and SGST. Inter-state sales charge one IGST at the full rate. Sample default: GTA freight ₹18,500 at 5%.
      </p>
      <GstCalculator />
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
          Put the same numbers on a{" "}
          <Link href="/templates/gst-invoice-template">GST tax invoice</Link>
          {" "}for a normal sale, or on an{" "}
          <Link href="/templates/self-invoice-rcm-template">RCM self invoice</Link>
          {" "}when you pay the tax. Not sure which document you need? Use{" "}
          <Link href="/tools/rcm-decision">self invoice vs supplier bill</Link>.
        </p>
        <p>
          Month-end GSTR-3B and ITC working papers are in the{" "}
          <Link href="/pack/gst-compliance">₹299 GST pack</Link>. This calculator is free and is not a return.
        </p>
      </div>
      <div className="mt-10">
        <PackCta />
      </div>
    </div>
  );
}
