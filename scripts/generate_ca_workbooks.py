"""Free CA workbooks: debtors ageing, bank reconciliation, TDS 26Q.

Run: python3 scripts/generate_ca_workbooks.py
Output: public/files/*.xlsx
"""

from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.worksheet import Worksheet

BRAND = "0F766E"
BRAND_LIGHT = "D7EEEB"
GREY = "F1F5F9"
WHITE = "FFFFFF"
DARK = "16181D"
money = "#,##0.00"
thin = Side(style="thin", color="C9D2DC")
box = Border(left=thin, right=thin, top=thin, bottom=thin)

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "files"


def style(
    ws: Worksheet,
    ref: str,
    *,
    value=None,
    bold=False,
    size=11,
    color=DARK,
    fill=None,
    align="left",
    border=False,
    number_format=None,
    wrap=False,
    italic=False,
):
    cell = ws[ref]
    if value is not None:
        cell.value = value
    cell.font = Font(name="Calibri", bold=bold, size=size, color=color, italic=italic)
    cell.alignment = Alignment(horizontal=align, vertical="center", wrap_text=wrap)
    if fill:
        cell.fill = PatternFill("solid", fgColor=fill)
    if border:
        cell.border = box
    if number_format:
        cell.number_format = number_format
    return cell


def widths(ws: Worksheet, sizes: list[int]) -> None:
    for i, width in enumerate(sizes, start=1):
        ws.column_dimensions[get_column_letter(i)].width = width


def write_ageing(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Debtors Ageing"
    ws.sheet_view.showGridLines = False
    widths(ws, [14, 28, 14, 14, 14, 14, 14, 10, 14, 14, 14, 14, 14])

    ws.merge_cells("A1:M1")
    style(ws, "A1", value="DEBTORS AGEING", bold=True, size=20, color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 32
    ws.merge_cells("A2:M2")
    style(ws, "A2", value="Who still owes you. Ageing is from the statement date vs each due date.", color="667085")

    style(ws, "A3", value="Business", bold=True, fill=BRAND_LIGHT, border=True)
    ws.merge_cells("B3:C3")
    style(ws, "B3", value="[Your Company Name]", border=True)
    style(ws, "D3", value="Statement date", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "E3", value=date(2026, 12, 7), border=True, align="center", number_format="dd-mm-yyyy")

    headers = [
        "Invoice No.",
        "Customer",
        "Invoice date",
        "Due date",
        "Amount",
        "Received",
        "Balance",
        "Days",
        "Not due",
        "0–30",
        "31–60",
        "61–90",
        "90+",
    ]
    for i, header in enumerate(headers, start=1):
        style(ws, f"{get_column_letter(i)}5", value=header, bold=True, color=WHITE, fill=BRAND, align="center", border=True)
    ws.row_dimensions[5].height = 24

    samples = [
        ("INV-041", "Mehta Traders", date(2026, 11, 5), date(2026, 11, 20), 47200, 0),
        ("INV-044", "Kulkarni Prints", date(2026, 11, 18), date(2026, 12, 3), 18500, 5000),
        ("INV-048", "Rao Electricals", date(2026, 11, 28), date(2026, 12, 13), 31860, 0),
        ("INV-051", "Shah Agencies", date(2026, 12, 1), date(2026, 12, 16), 9440, 9440),
        ("INV-052", "Iyer & Co.", date(2026, 10, 10), date(2026, 10, 25), 70800, 20000),
    ]
    first, n = 6, 25
    last = first + n - 1
    for offset, row in enumerate(range(first, last + 1)):
        sample = samples[offset] if offset < len(samples) else None
        style(ws, f"A{row}", value=sample[0] if sample else None, border=True)
        style(ws, f"B{row}", value=sample[1] if sample else None, border=True)
        style(ws, f"C{row}", value=sample[2] if sample else None, border=True, align="center", number_format="dd-mm-yyyy")
        style(ws, f"D{row}", value=sample[3] if sample else None, border=True, align="center", number_format="dd-mm-yyyy")
        style(ws, f"E{row}", value=sample[4] if sample else None, border=True, align="right", number_format=money)
        style(ws, f"F{row}", value=sample[5] if sample else 0, border=True, align="right", number_format=money)
        style(ws, f"G{row}", value=f"=IF(E{row}=\"\",\"\",E{row}-F{row})", border=True, align="right", number_format=money)
        style(ws, f"H{row}", value=f'=IF(D{row}="","",$E$3-D{row})', border=True, align="center")
        style(ws, f"I{row}", value=f'=IF(G{row}="","",IF(H{row}<0,G{row},0))', border=True, align="right", number_format=money)
        style(ws, f"J{row}", value=f'=IF(G{row}="","",IF(AND(H{row}>=0,H{row}<=30),G{row},0))', border=True, align="right", number_format=money)
        style(ws, f"K{row}", value=f'=IF(G{row}="","",IF(AND(H{row}>=31,H{row}<=60),G{row},0))', border=True, align="right", number_format=money)
        style(ws, f"L{row}", value=f'=IF(G{row}="","",IF(AND(H{row}>=61,H{row}<=90),G{row},0))', border=True, align="right", number_format=money)
        style(ws, f"M{row}", value=f'=IF(G{row}="","",IF(H{row}>90,G{row},0))', border=True, align="right", number_format=money)

    total = last + 1
    style(ws, f"A{total}", value="Totals", bold=True, fill=GREY, border=True)
    for col in "EFGHIJKLM":
        style(ws, f"{col}{total}", value=f"=SUM({col}{first}:{col}{last})", bold=True, fill=GREY, border=True, align="right", number_format=money)
    ws.merge_cells(f"A{total + 2}:M{total + 2}")
    style(
        ws,
        f"A{total + 2}",
        value="Balance must equal Not due + 0–30 + 31–60 + 61–90 + 90+. Chase 90+ first. This is not a substitute for your ledger.",
        italic=True,
        size=10,
        wrap=True,
    )
    wb.save(path)


def write_bank_rec(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Bank Reconciliation"
    ws.sheet_view.showGridLines = False
    widths(ws, [28, 16, 36, 16, 16])

    ws.merge_cells("A1:E1")
    style(ws, "A1", value="BANK RECONCILIATION", bold=True, size=20, color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 32
    ws.merge_cells("A2:E2")
    style(ws, "A2", value="Bring the cash book and the bank statement to the same figure.", color="667085")

    style(ws, "A3", value="Business", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "B3", value="[Your Company Name]", border=True)
    style(ws, "C3", value="Statement date", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "D3", value=date(2026, 11, 30), border=True, align="center", number_format="dd-mm-yyyy")

    style(ws, "A5", value="Cash book closing balance", bold=True, border=True, fill=GREY)
    style(ws, "B5", value=136500, border=True, align="right", number_format=money)
    style(ws, "A6", value="Add: interest credited in bank, not in books", border=True)
    style(ws, "B6", value=420, border=True, align="right", number_format=money)
    style(ws, "A7", value="Less: bank charges in statement, not in books", border=True)
    style(ws, "B7", value=118, border=True, align="right", number_format=money)
    style(ws, "A8", value="Adjusted cash book", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "B8", value="=B5+B6-B7", bold=True, fill=BRAND_LIGHT, border=True, align="right", number_format=money)

    style(ws, "A10", value="Bank statement balance", bold=True, border=True, fill=GREY)
    style(ws, "B10", value=137914, border=True, align="right", number_format=money)
    style(ws, "A11", value="Add: deposits in transit (in books, not in bank)", border=True)
    style(ws, "B11", value="=SUM(D16:D25)", border=True, align="right", number_format=money)
    style(ws, "A12", value="Less: cheques issued, not yet cleared", border=True)
    style(ws, "B12", value="=SUM(B16:B25)", border=True, align="right", number_format=money)
    style(ws, "A13", value="Adjusted bank", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "B13", value="=B10+B11-B12", bold=True, fill=BRAND_LIGHT, border=True, align="right", number_format=money)

    style(ws, "A14", value="Difference (must be 0)", bold=True, border=True)
    style(ws, "B14", value="=B8-B13", bold=True, border=True, align="right", number_format=money)

    style(ws, "A15", value="Uncleared cheques", bold=True, color=WHITE, fill=BRAND, border=True)
    style(ws, "B15", value="Amount", bold=True, color=WHITE, fill=BRAND, border=True, align="center")
    style(ws, "C15", value="Deposits in transit", bold=True, color=WHITE, fill=BRAND, border=True)
    style(ws, "D15", value="Amount", bold=True, color=WHITE, fill=BRAND, border=True, align="center")

    cheques = [("CHQ-118 rent", 25000), ("CHQ-121 stock", 9000)]
    deposits = [("NEFT INV-048", 31860), ("UPI cash sale", 1028)]
    for i in range(10):
        row = 16 + i
        c = cheques[i] if i < len(cheques) else (None, None)
        d = deposits[i] if i < len(deposits) else (None, None)
        style(ws, f"A{row}", value=c[0], border=True)
        style(ws, f"B{row}", value=c[1], border=True, align="right", number_format=money)
        style(ws, f"C{row}", value=d[0], border=True)
        style(ws, f"D{row}", value=d[1], border=True, align="right", number_format=money)

    ws.merge_cells("A27:E27")
    style(
        ws,
        "A27",
        value="When B14 is not zero, a row is missing or a figure is typed twice. Post bank charges and interest into the cash book, then refresh this sheet.",
        italic=True,
        size=10,
        wrap=True,
    )
    wb.save(path)


def write_tds(path: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "TDS 26Q Worksheet"
    ws.sheet_view.showGridLines = False
    widths(ws, [14, 26, 14, 12, 22, 16, 10, 14, 14, 14, 14])

    ws.merge_cells("A1:K1")
    style(ws, "A1", value="TDS PAYABLE / FORM 26Q WORKSHEET", bold=True, size=20, color=WHITE, fill=BRAND, align="center")
    ws.row_dimensions[1].height = 32
    ws.merge_cells("A2:K2")
    style(ws, "A2", value="Log each deduction. Totals are for your 26Q check, not a filed return.", color="667085")

    style(ws, "A3", value="Deductor / TAN", bold=True, fill=BRAND_LIGHT, border=True)
    ws.merge_cells("B3:C3")
    style(ws, "B3", value="[Your TAN]", border=True)
    style(ws, "D3", value="Quarter", bold=True, fill=BRAND_LIGHT, border=True)
    style(ws, "E3", value="Q3 FY 2026-27", border=True)

    headers = [
        "Payment date",
        "Deductee",
        "PAN",
        "Section",
        "Nature",
        "Amount paid",
        "Rate %",
        "TDS",
        "Challan no.",
        "BSR code",
        "Challan date",
    ]
    for i, header in enumerate(headers, start=1):
        style(ws, f"{get_column_letter(i)}5", value=header, bold=True, color=WHITE, fill=BRAND, align="center", border=True)

    samples = [
        (date(2026, 10, 7), "Patel Contractors", "ABCDE1234F", "194C", "Works contract", 85000, 1, "C-1041", "0510303", date(2026, 11, 7)),
        (date(2026, 10, 15), "Mehta & Associates", "AAACM1234G", "194J", "Professional fee", 45000, 10, "C-1041", "0510303", date(2026, 11, 7)),
        (date(2026, 11, 2), "Orbit Media", "AABCO5678H", "194H", "Commission", 12000, 5, "C-1102", "0510303", date(2026, 12, 7)),
    ]
    first, n = 6, 20
    last = first + n - 1
    for offset, row in enumerate(range(first, last + 1)):
        sample = samples[offset] if offset < len(samples) else None
        style(ws, f"A{row}", value=sample[0] if sample else None, border=True, align="center", number_format="dd-mm-yyyy")
        style(ws, f"B{row}", value=sample[1] if sample else None, border=True)
        style(ws, f"C{row}", value=sample[2] if sample else None, border=True)
        style(ws, f"D{row}", value=sample[3] if sample else None, border=True, align="center")
        style(ws, f"E{row}", value=sample[4] if sample else None, border=True)
        style(ws, f"F{row}", value=sample[5] if sample else None, border=True, align="right", number_format=money)
        style(ws, f"G{row}", value=sample[6] if sample else None, border=True, align="center")
        style(ws, f"H{row}", value=f'=IF(F{row}="","",ROUND(F{row}*G{row}/100,0))', border=True, align="right", number_format=money)
        style(ws, f"I{row}", value=sample[7] if sample else None, border=True)
        style(ws, f"J{row}", value=sample[8] if sample else None, border=True)
        style(ws, f"K{row}", value=sample[9] if sample else None, border=True, align="center", number_format="dd-mm-yyyy")

    total = last + 1
    style(ws, f"A{total}", value="Totals", bold=True, fill=GREY, border=True)
    style(ws, f"F{total}", value=f"=SUM(F{first}:F{last})", bold=True, fill=GREY, border=True, align="right", number_format=money)
    style(ws, f"H{total}", value=f"=SUM(H{first}:H{last})", bold=True, fill=GREY, border=True, align="right", number_format=money)
    ws.merge_cells(f"A{total + 2}:K{total + 2}")
    style(
        ws,
        f"A{total + 2}",
        value="Confirm section and rate with your CA (194C, 194J, 194H, 194I, etc.). Deposit TDS by the 7th of the next month. This sheet is not Form 26Q itself.",
        italic=True,
        size=10,
        wrap=True,
    )
    wb.save(path)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    ageing = OUT / "debtors-ageing-template.xlsx"
    bank = OUT / "bank-reconciliation-template.xlsx"
    tds = OUT / "tds-26q-worksheet.xlsx"
    write_ageing(ageing)
    write_bank_rec(bank)
    write_tds(tds)
    for path in (ageing, bank, tds):
        print(f"Saved {path} ({path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
