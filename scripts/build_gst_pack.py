"""
Builds pack-only Excel extras and the paid GST zip.

Run:  /tmp/th-xlsx/bin/python scripts/build_gst_pack.py
      (or any python with openpyxl)

Output:
  content/packs/gst-invoice-igst-template.xlsx
  content/packs/gta-freight-worked-example.xlsx
  content/packs/rcm-document-register.xlsx
  content/packs/gstr-3b-working-sheet.xlsx
  content/packs/itc-register.xlsx
  content/packs/th-gst-pack-k8m2n4p6q8r0.zip
"""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

BRAND = "0F766E"
BRAND_LIGHT = "D7EEEB"
GREY = "F1F5F9"
WHITE = "FFFFFF"
DARK = "16181D"
ACCENT = "B45309"

thin = Side(style="thin", color="C9D2DC")
box = Border(left=thin, right=thin, top=thin, bottom=thin)
money_fmt = "#,##0.00"
pct_fmt = "0%"

ROOT = Path(__file__).resolve().parents[1]
PACK_DIR = ROOT / "content" / "packs"
ZIP_NAME = "th-gst-pack-k8m2n4p6q8r0.zip"


def style(ws, ref, *, value=None, bold=False, size=11, color=DARK,
          fill=None, align="left", border=False, wrap=False,
          number_format=None, italic=False):
    c = ws[ref]
    if value is not None:
        c.value = value
    c.font = Font(name="Calibri", bold=bold, size=size, color=color, italic=italic)
    c.alignment = Alignment(horizontal=align, vertical="center", wrap_text=wrap)
    if fill:
        c.fill = PatternFill("solid", fgColor=fill)
    if border:
        c.border = box
    if number_format:
        c.number_format = number_format
    return c


def write_igst_invoice(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Tax Invoice (IGST)"
    ws.sheet_view.showGridLines = False
    for i, w in enumerate([6, 28, 12, 8, 12, 14, 8, 14, 14], start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

    ws.merge_cells("A1:I1")
    style(ws, "A1", value="TAX INVOICE (Inter-state — IGST)", bold=True, size=20,
          color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 32
    ws.merge_cells("A2:I2")
    style(ws, "A2",
          value="Use this when place of supply is a different state from your GST registration. Do not split CGST+SGST.",
          italic=True, size=10, color=ACCENT, align="center")

    ws.merge_cells("A4:E4")
    style(ws, "A4", value="[Your Company Name]", bold=True, size=14, color=BRAND)
    ws.merge_cells("A5:E5")
    style(ws, "A5", value="GSTIN: [22AAAAA0000A1Z5]   |   State: [Your State] (Code: [00])")

    meta = [("Invoice No.", "[INV-001]"), ("Invoice Date", "[DD-MM-YYYY]"),
            ("Place of Supply", "[Other State (Code)]"), ("Reverse Charge", "No")]
    r = 4
    for label, val in meta:
        style(ws, f"G{r}", value=label, bold=True, fill=GREY, border=True)
        ws.merge_cells(f"H{r}:I{r}")
        style(ws, f"H{r}", value=val, border=True)
        r += 1

    ws.merge_cells("A9:I9")
    style(ws, "A9", value="BILL TO", bold=True, color=WHITE, fill=BRAND, border=True)
    for row, key in ((10, "Customer Name"), (11, "Address"), (12, "GSTIN"), (13, "State & Code")):
        ws.merge_cells(f"A{row}:I{row}")
        style(ws, f"A{row}", value=f"{key}: [ ]", border=True)

    header = 15
    for i, h in enumerate(["S.No", "Item Description", "HSN/SAC", "Qty", "Rate",
                           "Taxable Value", "GST %", "IGST", "Total"], start=1):
        style(ws, f"{get_column_letter(i)}{header}", value=h, bold=True, color=WHITE,
              fill=BRAND, align="center", border=True, wrap=True)
    first, n = header + 1, 8
    last = first + n - 1
    samples = [(1, "Consulting (inter-state)", "9983", 1, 25000, 0.18),
               (2, "Spare part — interstate", "8708", 4, 1800, 0.18)]
    for idx, row in enumerate(range(first, last + 1)):
        sample = samples[idx] if idx < len(samples) else None
        style(ws, f"A{row}", value=(sample[0] if sample else None), align="center", border=True)
        style(ws, f"B{row}", value=(sample[1] if sample else None), border=True)
        style(ws, f"C{row}", value=(sample[2] if sample else None), align="center", border=True)
        style(ws, f"D{row}", value=(sample[3] if sample else None), align="center", border=True)
        style(ws, f"E{row}", value=(sample[4] if sample else None), align="right",
              border=True, number_format=money_fmt)
        style(ws, f"G{row}", value=(sample[5] if sample else None), align="center",
              border=True, number_format=pct_fmt)
        style(ws, f"F{row}",
              value=f'=IF(OR($D{row}="",$E{row}=""),"",ROUND($D{row}*$E{row},2))',
              align="right", border=True, number_format=money_fmt)
        style(ws, f"H{row}",
              value=f'=IF($F{row}="","",ROUND($F{row}*$G{row},2))',
              align="right", border=True, number_format=money_fmt)
        style(ws, f"I{row}",
              value=f'=IF($F{row}="","",$F{row}+$H{row})',
              align="right", border=True, number_format=money_fmt)
        if idx % 2:
            for i in range(1, 10):
                ws[f"{get_column_letter(i)}{row}"].fill = PatternFill("solid", fgColor=GREY)

    def total(row, label, formula, strong=False):
        ws.merge_cells(f"A{row}:G{row}")
        style(ws, f"A{row}", value=label, bold=True, align="right",
              fill=(BRAND if strong else BRAND_LIGHT),
              color=(WHITE if strong else DARK), border=True)
        style(ws, f"H{row}", border=True, fill=(BRAND if strong else BRAND_LIGHT))
        style(ws, f"I{row}", value=formula, bold=True, align="right",
              border=True, number_format=money_fmt,
              fill=(BRAND if strong else BRAND_LIGHT),
              color=(WHITE if strong else DARK))

    t = last + 1
    total(t, "Total Taxable Value", f"=ROUND(SUM(F{first}:F{last}),2)")
    total(t + 1, "Total IGST", f"=ROUND(SUM(H{first}:H{last}),2)")
    total(t + 2, "GRAND TOTAL (₹)", f"=ROUND(SUM(I{first}:I{last}),0)", strong=True)
    ws.merge_cells(f"A{t+4}:I{t+4}")
    style(ws, f"A{t+4}",
          value="Amount in words: [ Rupees ______________________ Only ]",
          bold=True, italic=True)
    wb.save(path)


def write_gta_example(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "GTA RCM Example"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 36
    ws.column_dimensions["B"].width = 28
    ws.column_dimensions["C"].width = 22

    ws.merge_cells("A1:C1")
    style(ws, "A1", value="WORKED EXAMPLE — GTA freight under RCM", bold=True,
          size=18, color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 30
    ws.merge_cells("A2:C2")
    style(ws, "A2",
          value="Filled numbers for learning. Confirm the 5% vs 12% GTA rate with your CA.",
          italic=True, size=10, color=ACCENT, align="center")

    rows = [
        (4, "Self invoice no.", "SI-014"),
        (5, "Payment voucher no.", "PV-014"),
        (6, "Date of service (LR date)", "15-09-2026"),
        (7, "Recipient GSTIN (you)", "[Your GSTIN]"),
        (8, "GTA name", "Sample Roadways"),
        (9, "GTA GSTIN", "(blank — unregistered)"),
        (10, "Freight billed by GTA (₹)", 18500),
        (11, "GST rate", 0.05),
        (12, "CGST 2.5% (₹)", "=ROUND(B10*B11/2,2)"),
        (13, "SGST 2.5% (₹)", "=ROUND(B10*B11/2,2)"),
        (14, "GST to government (₹)", "=B12+B13"),
        (15, "Pay GTA (NEFT) (₹)", "=B10"),
        (16, "GSTR-3B Table 3.1(d) taxable", "=B10"),
        (17, "GSTR-3B Table 3.1(d) tax", "=B14"),
        (18, "GSTR-3B Table 4A(3) ITC", "=B14"),
    ]
    for row, label, val in rows:
        style(ws, f"A{row}", value=label, bold=True, fill=GREY, border=True)
        cell = style(ws, f"B{row}", value=val, border=True)
        if row in (10, 12, 13, 14, 15, 16, 17, 18):
            cell.number_format = money_fmt
        if row == 11:
            cell.number_format = pct_fmt
        ws.merge_cells(f"B{row}:C{row}")

    ws.merge_cells("A20:C22")
    style(ws, "A20",
          value=("Do not add ₹925 to the GTA NEFT. Pay them ₹18,500. Pay ₹925 from the "
                 "electronic cash ledger. Keep LR + SI-014 + PV-014 + UTR in one folder. "
                 "Copy these numbers into the free self invoice and payment voucher files."),
          border=True, wrap=True, italic=True)
    ws.row_dimensions[20].height = 22
    ws.row_dimensions[21].height = 22
    ws.row_dimensions[22].height = 22
    wb.save(path)


def write_register(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "RCM Register"
    ws.sheet_view.showGridLines = False
    headers = ["Date", "Self Invoice No.", "Payment Voucher No.", "Supplier",
               "Reason (GTA / URD / Advocate)", "Taxable (₹)", "GST %",
               "GST to govt (₹)", "Paid to supplier (₹)", "UTR", "GSTR-3B month"]
    widths = [12, 16, 18, 24, 26, 14, 10, 16, 18, 16, 14]
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.merge_cells("A1:K1")
    style(ws, "A1", value="RCM DOCUMENT REGISTER — join SI and PV for the year",
          bold=True, size=16, color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 28
    for i, h in enumerate(headers, start=1):
        style(ws, f"{get_column_letter(i)}3", value=h, bold=True, color=WHITE,
              fill=BRAND, align="center", border=True, wrap=True)
    ws.row_dimensions[3].height = 30
    # Sample row matching the GTA example
    style(ws, "A4", value="15-09-2026", border=True)
    style(ws, "B4", value="SI-014", border=True)
    style(ws, "C4", value="PV-014", border=True)
    style(ws, "D4", value="Sample Roadways", border=True)
    style(ws, "E4", value="GTA", border=True)
    style(ws, "F4", value=18500, border=True, number_format=money_fmt)
    style(ws, "G4", value=0.05, border=True, number_format=pct_fmt)
    style(ws, "H4", value="=IF(F4=\"\",\"\",ROUND(F4*G4,2))", border=True, number_format=money_fmt)
    style(ws, "I4", value="=F4", border=True, number_format=money_fmt)
    style(ws, "J4", value="[UTR]", border=True)
    style(ws, "K4", value="Sep-2026", border=True)
    for row in range(5, 25):
        for col in range(1, 12):
            style(ws, f"{get_column_letter(col)}{row}", border=True)
        style(ws, f"H{row}",
              value=f'=IF(F{row}="","",ROUND(F{row}*G{row},2))',
              number_format=money_fmt, border=True)
        style(ws, f"I{row}", value=f'=IF(F{row}="","",F{row})',
              number_format=money_fmt, border=True)
    ws.merge_cells("A26:K26")
    style(ws, "A26",
          value="One row per RCM inward supply. Never reuse SI or PV numbers. Totals are for your GSTR-3B check, not a substitute for the return.",
          italic=True, size=10)
    wb.save(path)


def write_gstr3b(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "GSTR-3B working"
    ws.sheet_view.showGridLines = False
    for i, w in enumerate([48, 16, 14, 14, 14], start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

    ws.merge_cells("A1:E1")
    style(ws, "A1", value="GSTR-3B WORKING SHEET", bold=True, size=18, color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 30
    ws.merge_cells("A2:E2")
    style(ws, "A2", value="Working paper for one tax period. Not a filed return. Confirm tables with your CA.", italic=True, size=10)

    style(ws, "A3", value="GSTIN / legal name", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "B3", value="[Your GSTIN]", border=True)
    style(ws, "C3", value="Period", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "D3", value="Nov-2026", border=True)

    headers = ["Line", "Taxable value", "IGST", "CGST", "SGST"]
    for i, header in enumerate(headers, start=1):
        style(ws, f"{get_column_letter(i)}5", value=header, bold=True, color=WHITE, fill=BRAND, align="center", border=True)

    rows = [
        ("3.1 (a) Outward taxable supplies (other than zero rated, nil, exempt)", 240000, 0, 21600, 21600),
        ("3.1 (b) Outward zero rated", 0, 0, 0, 0),
        ("3.1 (c) Other outward (nil / exempt)", 0, 0, 0, 0),
        ("3.1 (d) Inward supplies liable to reverse charge", 18500, 0, 462.5, 462.5),
        ("4A (3) ITC on reverse charge", None, 0, 462.5, 462.5),
        ("4A (5) All other ITC (inward invoices)", None, 0, 9000, 9000),
        ("4B ITC reversed", None, 0, 0, 0),
    ]
    for i, (label, taxable, igst, cgst, sgst) in enumerate(rows):
        r = 6 + i
        style(ws, f"A{r}", value=label, border=True, wrap=True)
        style(ws, f"B{r}", value=taxable if taxable is not None else None, border=True, align="right", number_format=money_fmt)
        style(ws, f"C{r}", value=igst, border=True, align="right", number_format=money_fmt)
        style(ws, f"D{r}", value=cgst, border=True, align="right", number_format=money_fmt)
        style(ws, f"E{r}", value=sgst, border=True, align="right", number_format=money_fmt)
        ws.row_dimensions[r].height = 28

    style(ws, "A13", value="Net GST payable (cash ledger) — outward tax + RCM − net ITC", bold=True, fill=BRAND_LIGHT, border=True, wrap=True)
    style(ws, "C13", value="=C6+C9-C10-C11+C12", bold=True, fill=BRAND_LIGHT, border=True, align="right", number_format=money_fmt)
    style(ws, "D13", value="=D6+D9-D10-D11+D12", bold=True, fill=BRAND_LIGHT, border=True, align="right", number_format=money_fmt)
    style(ws, "E13", value="=E6+E9-E10-E11+E12", bold=True, fill=BRAND_LIGHT, border=True, align="right", number_format=money_fmt)
    ws.merge_cells("A14:E14")
    style(
        ws,
        "A14",
        value="Sample: sales ₹2,40,000 at 18% plus GTA RCM ₹18,500 at 5%. RCM ₹925 is paid in cash and claimed as ITC in 4A(3) in the same month. Do not use ITC to pay the RCM line.",
        italic=True,
        size=10,
        wrap=True,
    )
    ws.row_dimensions[14].height = 36
    wb.save(path)


def write_itc_register(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "ITC register"
    ws.sheet_view.showGridLines = False
    widths = [12, 16, 16, 24, 12, 14, 12, 12, 12, 12, 14, 12]
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

    ws.merge_cells("A1:L1")
    style(ws, "A1", value="ITC REGISTER (INWARD)", bold=True, size=18, color=WHITE, fill=BRAND, align="center")
    ws.merge_cells("A2:L2")
    style(ws, "A2", value="Invoice-wise input tax. Tick GSTR-2B. Claim in GSTR-3B Table 4. Not a substitute for the return.", italic=True, size=10)

    headers = [
        "Date",
        "Invoice No.",
        "Supplier GSTIN",
        "Supplier",
        "HSN/SAC",
        "Taxable",
        "IGST",
        "CGST",
        "SGST",
        "2B match",
        "3B month",
        "Eligible",
    ]
    for i, header in enumerate(headers, start=1):
        style(ws, f"{get_column_letter(i)}4", value=header, bold=True, color=WHITE, fill=BRAND, align="center", border=True)

    samples = [
        ("2026-11-04", "PI-118", "27AABCU9603R1ZM", "Metro Steel", "7214", 50000, 0, 4500, 4500, "Y", "Nov-2026", 9000),
        ("2026-11-12", "SI-014", "", "Local GTA (RCM)", "9965", 18500, 0, 462.5, 462.5, "Y", "Nov-2026", 925),
        ("2026-11-20", "PI-204", "24AADCD1234F1Z5", "Office Mart", "8471", 12000, 0, 1080, 1080, "N", "", 0),
    ]
    first, n = 5, 20
    last = first + n - 1
    for offset, row in enumerate(range(first, last + 1)):
        sample = samples[offset] if offset < len(samples) else None
        style(ws, f"A{row}", value=sample[0] if sample else None, border=True, align="center")
        style(ws, f"B{row}", value=sample[1] if sample else None, border=True)
        style(ws, f"C{row}", value=sample[2] if sample else None, border=True)
        style(ws, f"D{row}", value=sample[3] if sample else None, border=True)
        style(ws, f"E{row}", value=sample[4] if sample else None, border=True)
        style(ws, f"F{row}", value=sample[5] if sample else None, border=True, align="right", number_format=money_fmt)
        style(ws, f"G{row}", value=sample[6] if sample else None, border=True, align="right", number_format=money_fmt)
        style(ws, f"H{row}", value=sample[7] if sample else None, border=True, align="right", number_format=money_fmt)
        style(ws, f"I{row}", value=sample[8] if sample else None, border=True, align="right", number_format=money_fmt)
        style(ws, f"J{row}", value=sample[9] if sample else None, border=True, align="center")
        style(ws, f"K{row}", value=sample[10] if sample else None, border=True, align="center")
        style(ws, f"L{row}", value=f'=IF(F{row}="","",IF(J{row}="Y",G{row}+H{row}+I{row},0))', border=True, align="right", number_format=money_fmt)

    total = last + 1
    style(ws, f"A{total}", value="Totals", bold=True, fill=GREY, border=True)
    for col in "FGHI":
        style(ws, f"{col}{total}", value=f"=SUM({col}{first}:{col}{last})", bold=True, fill=GREY, border=True, align="right", number_format=money_fmt)
    style(ws, f"L{total}", value=f"=SUM(L{first}:L{last})", bold=True, fill=GREY, border=True, align="right", number_format=money_fmt)
    ws.merge_cells(f"A{total + 2}:L{total + 2}")
    style(
        ws,
        f"A{total + 2}",
        value="Row SI-014 is RCM GTA: tax is paid in cash then claimed as ITC. Row PI-204 is unmatched in 2B so eligible ITC stays 0 until it appears.",
        italic=True,
        size=10,
        wrap=True,
    )
    wb.save(path)


GUIDE = """TemplateHub GST Pack (paid extras only)
=======================================
This zip does NOT include the free site files. Those stay free:
  https://templatehub.co.in/templates/gst-invoice-template
  https://templatehub.co.in/templates/self-invoice-rcm-template
  https://templatehub.co.in/templates/rcm-payment-voucher-template

WHAT IS IN THIS ZIP (not on the free pages)
1. 01-gst-invoice-igst-template.xlsx
   Inter-state tax invoice. One IGST column at the full rate. Use when
   place of supply is another state.
2. 02-gta-freight-worked-example.xlsx
   Filled GTA freight of Rs 18,500 at 5%. Shows what you pay the GTA
   vs what you pay the government, and the GSTR-3B tables.
3. 03-rcm-document-register.xlsx
   Year log that joins Self Invoice No. and Payment Voucher No.
4. 04-gstr-3b-working-sheet.xlsx
   One-month GSTR-3B working paper (3.1 and Table 4). Sample includes
   the GTA RCM line. Not a filed return.
5. 05-itc-register.xlsx
   Invoice-wise inward ITC with GSTR-2B match and eligible total.

HOW TO USE WITH THE FREE FILES
- Intra-state sale → free GST invoice.
- Inter-state sale → file 01 in this zip.
- Unregistered inward supply → free self invoice (SI-xxx) + free payment
  voucher (PV-xxx). Copy SI-014 / PV-014 from file 02 as a worked pattern.
- Log every RCM pair on file 03 the same day.
- After month-end, copy RCM and purchase tax into files 04 and 05.
- Pay RCM GST from the electronic cash ledger. Do not add GST to the supplier NEFT.

This pack is a spreadsheet kit, not legal advice. Confirm rates (especially GTA
5% vs 12%) with your CA.

Questions: hello@templatehub.co.in
"""


def main() -> None:
    PACK_DIR.mkdir(parents=True, exist_ok=True)
    igst = PACK_DIR / "gst-invoice-igst-template.xlsx"
    gta = PACK_DIR / "gta-freight-worked-example.xlsx"
    reg = PACK_DIR / "rcm-document-register.xlsx"
    gstr3b = PACK_DIR / "gstr-3b-working-sheet.xlsx"
    itc = PACK_DIR / "itc-register.xlsx"
    write_igst_invoice(igst)
    write_gta_example(gta)
    write_register(reg)
    write_gstr3b(gstr3b)
    write_itc_register(itc)

    zip_path = PACK_DIR / ZIP_NAME
    files = [
        (igst, "01-gst-invoice-igst-template.xlsx"),
        (gta, "02-gta-freight-worked-example.xlsx"),
        (reg, "03-rcm-document-register.xlsx"),
        (gstr3b, "04-gstr-3b-working-sheet.xlsx"),
        (itc, "05-itc-register.xlsx"),
    ]
    missing = [str(src) for src, _ in files if not src.exists()]
    if missing:
        raise SystemExit("Missing source files:\n" + "\n".join(missing))

    with ZipFile(zip_path, "w", ZIP_DEFLATED) as zf:
        zf.writestr("00-START-HERE.txt", GUIDE)
        for src, name in files:
            zf.write(src, name)
    print(f"Saved: {zip_path} ({zip_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
