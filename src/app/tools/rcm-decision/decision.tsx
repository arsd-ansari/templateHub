"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Registered = "yes" | "no" | "";
type Rcm = "yes" | "no" | "unsure" | "";

type Outcome = {
  title: string;
  body: string;
  links: { href: string; label: string }[];
};

export function RcmDecision() {
  const [registered, setRegistered] = useState<Registered>("");
  const [rcm, setRcm] = useState<Rcm>("");

  const outcome = useMemo<Outcome | null>(() => {
    if (!registered || !rcm) return null;
    if (rcm === "unsure") {
      return {
        title: "Confirm the supply with your CA first",
        body: "Common reverse-charge cases include GTA freight (when the GTA has not opted for forward charge), legal services from an advocate, and some notified goods. The two questions above only work after you know whether RCM applies.",
        links: [
          { href: "/templates/self-invoice-rcm-template", label: "RCM self invoice (if unregistered + RCM)" },
          { href: "/templates/rcm-bill-format", label: "RCM bill format (if registered supplier)" },
          { href: "/contact", label: "Ask the editor" }
        ]
      };
    }
    if (registered === "no" && rcm === "yes") {
      return {
        title: "Raise a self invoice. Then a payment voucher when you pay.",
        body: "The supplier is unregistered and GST is payable by you under reverse charge. You issue the tax invoice (Section 31(3)(f)). Do not add GST to the supplier's NEFT. Pay GST from the electronic cash ledger. When you pay the supplier, raise a payment voucher (Section 31(3)(g)).",
        links: [
          { href: "/templates/self-invoice-rcm-template", label: "Download RCM self invoice" },
          { href: "/templates/rcm-payment-voucher-template", label: "Download RCM payment voucher" },
          { href: "/tools/gst-calculator", label: "Split the GST" }
        ]
      };
    }
    if (registered === "no" && rcm === "no") {
      return {
        title: "Keep a URD purchase bill. Do not self-invoice.",
        body: "The shop is unregistered and this purchase is not reverse charge. Their bill is your expense voucher. Do not add CGST or SGST to it, and do not raise a self invoice.",
        links: [
          { href: "/templates/urd-purchase-bill-format", label: "URD purchase bill format" },
          { href: "/templates/gst-invoice-template", label: "GST invoice (only if you are the seller)" }
        ]
      };
    }
    if (registered === "yes" && rcm === "yes") {
      return {
        title: "Use the supplier's RCM bill. Do not self-invoice.",
        body: "A registered supplier who must not collect GST issues the tax invoice with reverse charge shown (GTA freight is the common sample). You pay the GST. You still raise a payment voucher on the day you pay. A self invoice is only for an unregistered supplier.",
        links: [
          { href: "/templates/rcm-bill-format", label: "RCM bill format (GTA sample)" },
          { href: "/templates/rcm-tax-invoice-format", label: "RCM tax invoice (legal services sample)" },
          { href: "/templates/rcm-payment-voucher-template", label: "RCM payment voucher" }
        ]
      };
    }
    return {
      title: "Use the supplier's normal GST tax invoice.",
      body: "The supplier is registered and GST is not reverse charge. They collect CGST and SGST (or IGST) from you. You do not raise a self invoice. Keep their tax invoice for ITC.",
      links: [
        { href: "/templates/gst-invoice-template", label: "GST tax invoice (if you are the seller)" },
        { href: "/pack/gst-compliance", label: "ITC register is in the ₹299 pack" }
      ]
    };
  }, [registered, rcm]);

  return (
    <form className="mt-8 grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">1. Is the supplier registered under GST?</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="registered" checked={registered === "yes"} onChange={() => setRegistered("yes")} />
          Yes — they have a GSTIN
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="registered" checked={registered === "no"} onChange={() => setRegistered("no")} />
          No — they are unregistered
        </label>
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">2. Is GST payable under reverse charge on this supply?</legend>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="rcm" checked={rcm === "yes"} onChange={() => setRcm("yes")} />
          Yes — notified RCM (GTA, advocate, or other notified supply)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="rcm" checked={rcm === "no"} onChange={() => setRcm("no")} />
          No — this is a normal purchase
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="radio" name="rcm" checked={rcm === "unsure"} onChange={() => setRcm("unsure")} />
          I am not sure
        </label>
      </fieldset>
      {outcome ? (
        <div className="rounded-md border border-[var(--border)] bg-[var(--muted)] p-4">
          <div className="font-semibold">{outcome.title}</div>
          <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">{outcome.body}</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {outcome.links.map((link) => (
              <li key={link.href}>
                <Link className="font-semibold text-[var(--primary)]" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">Answer both questions to see which file to use.</p>
      )}
    </form>
  );
}
