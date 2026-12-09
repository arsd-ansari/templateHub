"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyReset, fieldClass } from "@/components/tools/tool-ui";
import { gstLine, sumGstSplits, type GstPlace } from "@/lib/gst-math";
import { amountInWordsInr, formatInr, parseAmount } from "@/lib/money";

type Line = { description: string; hsn: string; qty: string; rate: string; gst: string };

export type GstDocConfig = {
  heading: string;
  numberLabel: string;
  defaultNumber: string;
  extraLabel: string;
  extraDefault: string;
  sellerRole: string;
  buyerRole: string;
  disclaimer: string;
  copyKind: string;
};

const SAMPLE_LINE: Line = { description: "Consulting services", hsn: "9983", qty: "10", rate: "1200", gst: "18" };

function splitLine(line: Line, place: GstPlace) {
  const qty = parseAmount(line.qty);
  const rate = parseAmount(line.rate);
  const gst = parseAmount(line.gst);
  if (qty === null || rate === null || gst === null) return null;
  const split = gstLine(qty, rate, gst, place);
  if (!split) return null;
  return { ...split, qty, rate, gst };
}

export function GstLineDocument({ config }: { config: GstDocConfig }) {
  const [sellerName, setSellerName] = useState("Sample Traders");
  const [sellerGstin, setSellerGstin] = useState("27AAAAA0000A1Z5");
  const [sellerAddress, setSellerAddress] = useState("Pune, Maharashtra");
  const [sellerState, setSellerState] = useState("Maharashtra");
  const [buyerName, setBuyerName] = useState("Sample Buyer");
  const [buyerGstin, setBuyerGstin] = useState("27BBBBB0000B1Z5");
  const [buyerAddress, setBuyerAddress] = useState("Pune, Maharashtra");
  const [docNo, setDocNo] = useState(config.defaultNumber);
  const [docDate, setDocDate] = useState("2026-12-09");
  const [extraDate, setExtraDate] = useState(config.extraDefault);
  const [placeOfSupply, setPlaceOfSupply] = useState("Maharashtra");
  const [place, setPlace] = useState<GstPlace>("intra");
  const [lines, setLines] = useState<Line[]>([SAMPLE_LINE]);

  const computed = useMemo(() => {
    const rows = lines.map((line) => ({ line, split: splitLine(line, place) }));
    if (rows.some((row) => !row.split)) return null;
    const splits = rows.map((row) => row.split!);
    return { rows, ...sumGstSplits(splits) };
  }, [lines, place]);

  const copyText = computed
    ? [
        `${config.copyKind} ${docNo} dated ${docDate}`,
        `${config.sellerRole}: ${sellerName} (${sellerGstin})`,
        `${config.buyerRole}: ${buyerName} (${buyerGstin})`,
        `${config.extraLabel}: ${extraDate}`,
        `Taxable: ₹${formatInr(computed.taxable)}`,
        `Total: ₹${formatInr(computed.total)}`,
        amountInWordsInr(computed.total),
        config.disclaimer
      ].join("\n")
    : "";

  function updateLine(index: number, patch: Partial<Line>) {
    setLines((current) => current.map((line, i) => (i === index ? { ...line, ...patch } : line)));
  }

  function reset() {
    setSellerName("Sample Traders");
    setSellerGstin("27AAAAA0000A1Z5");
    setSellerAddress("Pune, Maharashtra");
    setSellerState("Maharashtra");
    setBuyerName("Sample Buyer");
    setBuyerGstin("27BBBBB0000B1Z5");
    setBuyerAddress("Pune, Maharashtra");
    setDocNo(config.defaultNumber);
    setDocDate("2026-12-09");
    setExtraDate(config.extraDefault);
    setPlaceOfSupply("Maharashtra");
    setPlace("intra");
    setLines([SAMPLE_LINE]);
  }

  return (
    <div className="mt-8 grid gap-8">
      <form className="no-print grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            {config.sellerRole} name
            <input className={fieldClass} value={sellerName} onChange={(event) => setSellerName(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.sellerRole} GSTIN
            <input className={fieldClass} value={sellerGstin} onChange={(event) => setSellerGstin(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.sellerRole} address
            <input className={fieldClass} value={sellerAddress} onChange={(event) => setSellerAddress(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.sellerRole} state
            <input className={fieldClass} value={sellerState} onChange={(event) => setSellerState(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.buyerRole} name
            <input className={fieldClass} value={buyerName} onChange={(event) => setBuyerName(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.buyerRole} GSTIN
            <input className={fieldClass} value={buyerGstin} onChange={(event) => setBuyerGstin(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
            {config.buyerRole} address
            <input className={fieldClass} value={buyerAddress} onChange={(event) => setBuyerAddress(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.numberLabel}
            <input className={fieldClass} value={docNo} onChange={(event) => setDocNo(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Date
            <input className={fieldClass} type="date" value={docDate} onChange={(event) => setDocDate(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {config.extraLabel}
            <input className={fieldClass} type="date" value={extraDate} onChange={(event) => setExtraDate(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Place of supply
            <input className={fieldClass} value={placeOfSupply} onChange={(event) => setPlaceOfSupply(event.target.value)} />
          </label>
        </div>
        <fieldset className="grid gap-2">
          <legend className="text-sm font-semibold">Tax split</legend>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" name="place" checked={place === "intra"} onChange={() => setPlace("intra")} />
            Intra-state (CGST + SGST)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" name="place" checked={place === "inter"} onChange={() => setPlace("inter")} />
            Inter-state (IGST)
          </label>
        </fieldset>
        <div className="grid gap-3">
          <div className="text-sm font-semibold">Line items</div>
          {lines.map((line, index) => (
            <div key={index} className="grid gap-2 rounded-md border border-[var(--border)] p-3 sm:grid-cols-6">
              <input className={`${fieldClass} sm:col-span-2`} placeholder="Description" value={line.description} onChange={(event) => updateLine(index, { description: event.target.value })} />
              <input className={fieldClass} placeholder="HSN/SAC" value={line.hsn} onChange={(event) => updateLine(index, { hsn: event.target.value })} />
              <input className={fieldClass} placeholder="Qty" inputMode="decimal" value={line.qty} onChange={(event) => updateLine(index, { qty: event.target.value })} />
              <input className={fieldClass} placeholder="Rate" inputMode="decimal" value={line.rate} onChange={(event) => updateLine(index, { rate: event.target.value })} />
              <input className={fieldClass} placeholder="GST %" inputMode="decimal" value={line.gst} onChange={(event) => updateLine(index, { gst: event.target.value })} />
              {lines.length > 1 ? (
                <button type="button" className="text-left text-sm text-[var(--muted-foreground)] sm:col-span-6" onClick={() => setLines((current) => current.filter((_, i) => i !== index))}>
                  Remove line
                </button>
              ) : null}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => setLines((current) => [...current, { description: "", hsn: "", qty: "1", rate: "0", gst: "18" }])}>
            Add line
          </Button>
        </div>
      </form>

      <article className="print-sheet rounded-lg border border-[var(--border)] bg-white p-6 text-black">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-300 pb-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide">{config.heading}</div>
            <h2 className="mt-1 text-2xl font-bold">{sellerName || config.sellerRole}</h2>
            <p className="mt-1 text-sm">{sellerAddress}</p>
            <p className="text-sm">GSTIN: {sellerGstin}</p>
            <p className="text-sm">State: {sellerState}</p>
          </div>
          <div className="text-sm">
            <div>{config.numberLabel}: <strong>{docNo}</strong></div>
            <div>Date: <strong>{docDate}</strong></div>
            <div>{config.extraLabel}: <strong>{extraDate}</strong></div>
            <div>Place of supply: <strong>{placeOfSupply}</strong></div>
            <div>{place === "intra" ? "Intra-state: CGST + SGST" : "Inter-state: IGST"}</div>
          </div>
        </div>
        <div className="mt-4 text-sm">
          <div className="font-semibold">{config.buyerRole}</div>
          <p>{buyerName}</p>
          <p>{buyerAddress}</p>
          <p>GSTIN: {buyerGstin}</p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-300">
                <th className="py-2 pr-2">#</th>
                <th className="py-2 pr-2">Description</th>
                <th className="py-2 pr-2">HSN/SAC</th>
                <th className="py-2 pr-2">Qty</th>
                <th className="py-2 pr-2">Rate</th>
                <th className="py-2 pr-2">Taxable</th>
                {place === "intra" ? (
                  <>
                    <th className="py-2 pr-2">CGST</th>
                    <th className="py-2 pr-2">SGST</th>
                  </>
                ) : (
                  <th className="py-2 pr-2">IGST</th>
                )}
                <th className="py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {computed
                ? computed.rows.map((row, index) => (
                    <tr key={index} className="border-b border-neutral-200">
                      <td className="py-2 pr-2">{index + 1}</td>
                      <td className="py-2 pr-2">{row.line.description}</td>
                      <td className="py-2 pr-2">{row.line.hsn}</td>
                      <td className="py-2 pr-2">{row.split!.qty}</td>
                      <td className="py-2 pr-2">₹{formatInr(row.split!.rate)}</td>
                      <td className="py-2 pr-2">₹{formatInr(row.split!.taxable)}</td>
                      {place === "intra" ? (
                        <>
                          <td className="py-2 pr-2">₹{formatInr(row.split!.cgst)}</td>
                          <td className="py-2 pr-2">₹{formatInr(row.split!.sgst)}</td>
                        </>
                      ) : (
                        <td className="py-2 pr-2">₹{formatInr(row.split!.igst)}</td>
                      )}
                      <td className="py-2">₹{formatInr(row.split!.total)}</td>
                    </tr>
                  ))
                : (
                    <tr>
                      <td className="py-3" colSpan={9}>
                        Enter quantity, rate, and GST % for each line.
                      </td>
                    </tr>
                  )}
            </tbody>
          </table>
        </div>
        {computed ? (
          <div className="mt-4 ml-auto grid max-w-xs gap-1 text-sm">
            <div className="flex justify-between"><span>Taxable value</span><strong>₹{formatInr(computed.taxable)}</strong></div>
            {place === "intra" ? (
              <>
                <div className="flex justify-between"><span>CGST</span><strong>₹{formatInr(computed.cgst)}</strong></div>
                <div className="flex justify-between"><span>SGST</span><strong>₹{formatInr(computed.sgst)}</strong></div>
              </>
            ) : (
              <div className="flex justify-between"><span>IGST</span><strong>₹{formatInr(computed.igst)}</strong></div>
            )}
            <div className="flex justify-between border-t border-neutral-300 pt-2 text-base"><span>Grand total</span><strong>₹{formatInr(computed.total)}</strong></div>
          </div>
        ) : null}
        {computed ? <p className="mt-4 text-sm"><strong>Amount in words:</strong> {amountInWordsInr(computed.total)}</p> : null}
        <p className="mt-6 text-xs text-neutral-600">{config.disclaimer}</p>
        <div className="mt-8 grid grid-cols-2 gap-8 text-sm">
          <div>
            <div className="text-xs text-neutral-600">Receiver signature</div>
            <div className="mt-10 border-t border-neutral-300 pt-1">Authorised</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-neutral-600">For {sellerName || config.sellerRole}</div>
            <div className="mt-10 border-t border-neutral-300 pt-1">Authorised signatory</div>
          </div>
        </div>
      </article>

      <div className="no-print flex flex-wrap gap-2">
        <Button type="button" onClick={() => window.print()}>
          Print / Save as PDF
        </Button>
        <CopyReset text={copyText} onReset={reset} />
      </div>
    </div>
  );
}
