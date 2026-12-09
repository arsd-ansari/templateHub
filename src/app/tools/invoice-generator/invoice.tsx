"use client";

import { GstLineDocument } from "@/components/tools/gst-line-doc";

export function InvoiceGenerator() {
  return (
    <GstLineDocument
      config={{
        heading: "Tax invoice",
        numberLabel: "Invoice number",
        defaultNumber: "TH-1001",
        extraLabel: "Supply date",
        extraDefault: "2026-12-09",
        sellerRole: "Seller",
        buyerRole: "Bill to",
        copyKind: "Tax invoice",
        disclaimer:
          "Helper tax invoice for print or Save as PDF. Confirm GSTIN, HSN/SAC, and place of supply before you send it. This is not a filed GST return."
      }}
    />
  );
}
