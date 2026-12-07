import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Scale } from "lucide-react";
import { PackCta } from "@/components/pack/pack-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: "Free GST Tools — Calculator and RCM Decision",
  description:
    "Free GST tools: split CGST, SGST, and IGST, and decide whether you need a self invoice or the supplier's bill.",
  alternates: { canonical: "/tools" }
};

const TOOLS = [
  {
    href: "/tools/gst-calculator",
    title: "GST split calculator",
    icon: Calculator,
    text: "Enter a taxable amount and rate. See CGST + SGST for a local sale, or IGST for an inter-state sale. Works with tax-inclusive figures too."
  },
  {
    href: "/tools/rcm-decision",
    title: "Self invoice vs supplier bill",
    icon: Scale,
    text: "Answer two questions. The page tells you whether to raise a self invoice, keep the supplier's RCM bill, use a normal GST invoice, or keep a URD purchase bill."
  }
];

export default function ToolsPage() {
  return (
    <div className="container max-w-3xl py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Free GST tools",
          url: `${SITE_URL}/tools`,
          description: "GST split calculator and a self invoice vs supplier bill helper."
        }}
      />
      <p className="text-sm text-[var(--muted-foreground)]">
        <Link href="/">Home</Link> / Tools
      </p>
      <h1 className="mt-4 text-4xl font-bold leading-tight">Free GST tools</h1>
      <p className="mt-4 text-lg leading-8 text-[var(--muted-foreground)]">
        Calculators and decision helpers. They do not replace Excel files or a CA. No sign-up.
      </p>
      <ul className="mt-8 grid gap-4">
        {TOOLS.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="flex gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 hover:bg-[var(--muted)]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)]">
                <tool.icon size={20} />
              </span>
              <span>
                <span className="block text-lg font-semibold">{tool.title}</span>
                <span className="mt-1 block text-sm leading-6 text-[var(--muted-foreground)]">{tool.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm leading-6 text-[var(--muted-foreground)]">
        Need the Excel files after you decide? Start with the{" "}
        <Link className="font-semibold text-[var(--primary)]" href="/templates/gst-invoice-template">GST invoice</Link>
        ,{" "}
        <Link className="font-semibold text-[var(--primary)]" href="/templates/self-invoice-rcm-template">RCM self invoice</Link>
        , or the{" "}
        <Link className="font-semibold text-[var(--primary)]" href="/pack/gst-compliance">₹299 GST pack</Link>
        {" "}for GSTR-3B and ITC.
      </p>
      <div className="mt-10">
        <PackCta />
      </div>
    </div>
  );
}
