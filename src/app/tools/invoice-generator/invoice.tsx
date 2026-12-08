"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyReset, fieldClass } from "@/components/tools/tool-ui";
import { splitGst, type GstPlace } from "@/lib/gst-math";
import { amountInWordsInr, formatInr, parseAmount, round2 } from "@/lib/money";

type Line = { description: string; hsn: string; qty: string; rate: string; gst: string };

const SAMPLE_LINE: Line = { description: "Consulting services", hsn: "9983", qty: "10", rate: "1200", gst: "18" };

const DEFAULTS = {
  sellerName: "Sample Traders",
  sellerGstin: "27AAAAA0000A1Z5",
  sellerAddress: "Pune, Maharashtra",
  sellerState: "Maharashtra",
  buyerName: "Sample Buyer",
  buyerGstin: "27BBBBB0000B1Z5",
  buyerAddress: "Pune, Maharashtra",
  invoiceNo: "TH-1001",
  invoiceDate: "2026-12-08",
  placeOfSupply: "Maharashtra",
  place: "intra" as GstPlace,
  lines: [SAMPLE_LINE]
};

function lineSplit(line: Line, place: GstPlace) {
  const qty = parseAmount(line.qty);
  const rate = parseAmount(line.rate);
  const gst = parseAmount(line.gst);
  if (qty === null || rate === null || gst === null) return null;
  const taxable = round2(qty * rate);
  const split = splitGst(taxable, gst, place, false);
  if (!split) return null;
  return { ...split, qty, rate, gst };
}

export function InvoiceGenerator() {
  const [sellerName, setSellerName] = useState(DEFAULTS.sellerName);
  const [sellerGstin, setSellerGstin] = useState(DEFAULTS.sellerGstin);
  const [sellerAddress, setSellerAddress] = useState(DEFAULTS.sellerAddress);
  const [sellerState, setSellerState] = useState(DEFAULTS.sellerState);
  const [buyerName, setBuyerName] = useState(DEFAULTS.buyerName);
  const [buyerGstin, setBuyerGstin] = useState(DEFAULTS.buyerGstin);
  const [buyerAddress, setBuyerAddress] = useState(DEFAULTS.buyerAddress);
  const [invoiceNo, setInvoiceNo] = useState(DEFAULTS.invoiceNo);
  const [invoiceDate, setInvoiceDate] = useState(DEFAULTS.invoiceDate);
  const [placeOfSupply, setPlaceOfSupply] = useState(DEFAULTS.placeOfSupply);
  const [place, setPlace] = useState<GstPlace>(DEFAULTS.place);
  const [lines, setLines] = useState<Line[]>(DEFAULTS.lines);

  const computed = useMemo(() => {
    const rows = lines.map((line) => ({ line, split: lineSplit(line, place) }));
    if (rows.some((row) => !row.split)) return null;
    const splits = rows.map((row) => row.split!);
    const taxable = round2(splits.reduce((sum, row) => sum + row.taxable, 0));
    const cgst = round2(splits.reduce((sum, row) => sum + row.cgst, 0));
    const sgst = round2(splits.reduce((sum, row) => sum + row.sgst, 0));
    const igst = round2(splits.reduce((sum, row) => sum + row.igst, 0));
    const total = round2(splits.reduce((sum, row) => sum + row.total, 0));
    return { rows, taxable, cgst, sgst, igst, total };
  }, [lines, place]);

  const copyText = computed
    ? [
        `Tax invoice ${invoiceNo} dated ${invoiceDate}`,
        `Seller: ${sellerName} (${sellerGstin})`,
        `Buyer: ${buyerName} (${buyerGstin})`,
        `Place of supply: ${placeOfSupply} (${place === "intra" ? "CGST + SGST" : "IGST"})`,
        ...computed.rows.map(
          (row, index) =>
            `${index + 1}. ${row.line.description} HSN ${row.line.hsn} — ₹${formatInr(row.split!.taxable)}`
        ),
        `Taxable: ₹${formatInr(computed.taxable)}`,
        `CGST: ₹${formatInr(computed.cgst)}`,
        `SGST: ₹${formatInr(computed.sgst)}`,
        `IGST: ₹${formatInr(computed.igst)}`,
        `Total: ₹${formatInr(computed.total)}`,
        amountInWordsInr(computed.total),
        "Browser helper. Confirm GSTIN and HSN before you send. Not a GST return."
      ].join("\n")
    : "";

  function updateLine(index: number, patch: Partial<Line>) {
    setLines((current) => current.map((line, i) => (i === index ? { ...line, ...patch } : line)));
  }

  function reset() {
    setSellerName(DEFAULTS.sellerName);
    setSellerGstin(DEFAULTS.sellerGstin);
    setSellerAddress(DEFAULTS.sellerAddress);
    setSellerState(DEFAULTS.sellerState);
    setBuyerName(DEFAULTS.buyerName);
    setBuyerGstin(DEFAULTS.buyerGstin);
    setBuyerAddress(DEFAULTS.buyerAddress);
    setInvoiceNo(DEFAULTS.invoiceNo);
    setInvoiceDate(DEFAULTS.invoiceDate);
    setPlaceOfSupply(DEFAULTS.placeOfSupply);
    setPlace(DEFAULTS.place);
    setLines([SAMPLE_LINE]);
  }

  return (
    <div className="mt-8 grid gap-8">
      <form className="no-print grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Seller name
            <input className={fieldClass} value={sellerName} onChange={(event) => setSellerName(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Seller GSTIN
            <input className={fieldClass} value={sellerGstin} onChange={(event) => setSellerGstin(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Seller address
            <input className={fieldClass} value={sellerAddress} onChange={(event) => setSellerAddress(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Seller state
            <input className={fieldClass} value={sellerState} onChange={(event) => setSellerState(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Buyer name
            <input className={fieldClass} value={buyerName} onChange={(event) => setBuyerName(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Buyer GSTIN
            <input className={fieldClass} value={buyerGstin} onChange={(event) => setBuyerGstin(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
            Buyer address
            <input className={fieldClass} value={buyerAddress} onChange={(event) => setBuyerAddress(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Invoice number
            <input className={fieldClass} value={invoiceNo} onChange={(event) => setInvoiceNo(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Invoice date
            <input className={fieldClass} type="date" value={invoiceDate} onChange={(event) => setInvoiceDate(event.target.value)} />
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
            <div className="text-xs font-semibold uppercase tracking-wide">Tax invoice</div>
            <h2 className="mt-1 text-2xl font-bold">{sellerName || "Seller"}</h2>
            <p className="mt-1 text-sm">{sellerAddress}</p>
            <p className="text-sm">GSTIN: {sellerGstin}</p>
            <p className="text-sm">State: {sellerState}</p>
          </div>
          <div className="text-sm">
            <div>Invoice no.: <strong>{invoiceNo}</strong></div>
            <div>Date: <strong>{invoiceDate}</strong></div>
            <div>Place of supply: <strong>{placeOfSupply}</strong></div>
            <div>{place === "intra" ? "Intra-state: CGST + SGST" : "Inter-state: IGST"}</div>
          </div>
        </div>
        <div className="mt-4 text-sm">
          <div className="font-semibold">Bill to</div>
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
        <p className="mt-6 text-xs text-neutral-600">
          Helper tax invoice for print or Save as PDF. Confirm GSTIN, HSN/SAC, and place of supply before you send it. This is not a filed GST return.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-8 text-sm">
          <div>
            <div className="text-xs text-neutral-600">Receiver signature</div>
            <div className="mt-10 border-t border-neutral-300 pt-1">Authorised</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-neutral-600">For {sellerName || "seller"}</div>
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
