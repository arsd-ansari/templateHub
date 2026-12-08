import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PackCta } from "@/components/pack/pack-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedTools } from "@/components/tools/related-tools";
import { SITE_URL } from "@/constants/site";
import { RcmDecision } from "./decision";

export const metadata: Metadata = {
  title: "Self Invoice vs Supplier Bill — GST RCM Helper",
  description:
    "Free helper: decide whether you need a GST self invoice, the supplier's RCM bill, a normal tax invoice, or a URD purchase bill.",
  alternates: { canonical: "/tools/rcm-decision" }
};

export default function RcmDecisionPage() {
  return (
    <div className="container max-w-3xl py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Self invoice vs supplier bill",
          url: `${SITE_URL}/tools/rcm-decision`,
          applicationCategory: "FinanceApplication",
          offers: { "@type": "Offer", price: 0, priceCurrency: "INR" }
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: "Self invoice vs supplier bill" }]} />
      <h1 className="mt-4 text-4xl font-bold leading-tight">Self invoice vs supplier bill</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--muted-foreground)]">
        Two questions. The page names the Excel file to download. A self invoice is only for an unregistered supplier when GST is payable by you under reverse charge.
      </p>
      <RcmDecision />
      <div className="prose mt-10">
        <h2>Why this mix-up happens</h2>
        <p>
          People search “RCM invoice format” and “RCM bill format” for different jobs. If the supplier is unregistered, you raise the tax invoice yourself. If the supplier is registered and must not collect GST — a GTA that has not opted for forward charge is the usual case — they issue the bill, and you do not also self-invoice.
        </p>
        <p>
          Either way, raise a{" "}
          <Link href="/templates/rcm-payment-voucher-template">payment voucher</Link>
          {" "}on the day you pay. Split the tax with the{" "}
          <Link href="/tools/gst-calculator">GST calculator</Link>.
        </p>
        <p>
          This tool is not legal advice. Confirm whether the supply is notified under reverse charge with your CA. GSTR-3B Table 3.1(d) and the ITC register are in the{" "}
          <Link href="/pack/gst-compliance">₹299 GST pack</Link>.
        </p>
      </div>
      <RelatedTools slug="rcm-decision" />
      <div className="mt-10">
        <PackCta />
      </div>
    </div>
  );
}
