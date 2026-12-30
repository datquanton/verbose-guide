"""Round-trip test for excel_to_report.py.

Builds a workbook laid out like the Bloomberg 'Daily data' file from the numbers
in one report (charts at the exact ranges the charts reference, sidebar blocks
on a Dashboard sheet, a VN30 sheet, a Technical sheet), then:
  1. `suggest` must recover the mapping from that workbook + report,
  2. `fill` into an OLDER report must reproduce the newer report's numbers,
  3. a planted '#N/A Requesting Data...' cell must be refused, not written,
  4. a planted '#N/A N/A' cell must become the mapping's na_text.

Run:  python3 daily_report/tests/test_excel_to_report.py [NEW.docx] [OLD.docx]
"""
import datetime as dt
import io
import os
import re
import sys
import tempfile
import zipfile
from contextlib import redirect_stdout

import openpyxl
import yaml
from lxml import etree

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import excel_to_report as X  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))
NEW = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "Daily_MAS_20261222.docx")
OLD = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "Daily_MAS_20261216.docx")


def num(text):
    t = text.replace(",", "").strip()
    try:
        return float(t)
    except ValueError:
        return None


def fmt_for(text):
    """Excel number format that shows a value the way the report text does."""
    t = text.strip()
    dec = len(t.split(".")[1]) if "." in t else 0
    base = "#,##0" if "," in t or abs(num(t) or 0) >= 1000 else "0"
    return base + ("." + "0" * dec if dec else "")


def jitter(text):
    """A value with extra precision that still displays as `text`."""
    v = num(text)
    dec = len(text.split(".")[1]) if "." in text else 0
    return round(v + (0.3 * 10 ** -dec if v >= 0 else -0.3 * 10 ** -dec), dec + 3)


def build_book(report_path, path):
    rep = X.Report(report_path)
    wb = openpyxl.Workbook()
    wb.remove(wb.active)
    sheets = {}

    def ws(name):
        if name not in sheets:
            sheets[name] = wb.create_sheet(name)
        return sheets[name]

    # --- sidebar blocks on Dashboard (Valuation where chart 4 expects it: A16:E20, C/D/E)
    side = X.sidebar_sections([t for t in rep.root.iter(X.W + "tbl")
                               if X.sidebar_sections(t, X.SIDEBAR_TITLES)][0], X.SIDEBAR_TITLES)
    d = ws("Dashboard")
    layout = {"Market performance": (3, "ABCDE"), "Valuation": (16, "ACDE"), "Key rates": (24, "ABCDE"),
              "FX": (30, "ABCDE"), "Daily trading value (US$mn)": (40, "ABCD"),
              "Daily foreign trading value (US$mn)": (46, "ABCD")}
    for title, (r0, cols) in layout.items():
        d.cell(r0 - 1, 1).value = title
        for i, (label, cells) in enumerate(side[title]):
            d[f"{cols[0]}{r0 + i}"] = label
            for col, tc in zip(cols[1:], cells[1:]):
                t = X.tc_text(tc)
                if num(t) is None:
                    continue
                c = d[f"{col}{r0 + i}"]
                c.value, c.number_format = jitter(t), fmt_for(t)
    d["D4"] = "#N/A Requesting Data..."              # planted: Market performance, HNX, 1M column

    # --- VN30 sheet: names A, tickers B, data C..R
    v = ws("VN30")
    tbl = X.anchored_tables(rep.root, "Name")[0]
    wcols = [2, 4, 5, 6, 8, 9, 10, 11, 13, 14, 15, 17, 19, 20, 21, 22]
    rows = [r for r in X.rows_of(tbl)[2:] if len(r) > 3]
    for i, cells in enumerate(rows):
        r = 5 + i
        v[f"A{r}"] = X.tc_text(cells[0])
        v[f"B{r}"] = X.tc_text(cells[1]) or None
        for j, wc in enumerate(wcols):
            if wc >= len(cells):
                continue
            t = X.tc_text(cells[wc])
            c = v.cell(r, 3 + j)
            if re.fullmatch(r"\d{1,2}/\d{1,2}/\d{4}", t):
                m, dd, y = map(int, t.split("/"))
                c.value, c.number_format = dt.datetime(y, m, dd), "m/d/yyyy"
            elif num(t) is not None:
                c.value, c.number_format = jitter(t), fmt_for(t)
            elif t:
                c.value = t
    v["R10"] = "#N/A N/A"                               # planted: no-data answer for a dividend cell

    # --- Technical sheet
    t = ws("Technical")
    s = X.anchored_tables(rep.root, "Summary")[0]
    for i, cells in enumerate(X.rows_of(s)[2:5]):
        t[f"A{2 + i}"] = re.sub(r"\s*\(.*\)$", "", X.tc_text(cells[0]))
        t[f"B{2 + i}"] = num(X.tc_text(cells[1]))
        t[f"B{2 + i}"].number_format = "#,##0"
    t["C2"] = dt.datetime(2026, 12, 22)

    # --- chart data at the ranges each chart names (last: Valuation shares cells with chart 4)
    C = X.C
    for part, root in rep.charts.items():
        for ser in root.iter(C + "ser"):
            for kind in ("tx", "cat", "val"):
                ref, cache = X._cache_of(ser.find(C + kind))
                if ref is None or cache is None:
                    continue
                sheet, a, b = X.parse_ref(ref.find(C + "f").text)
                cells = [(r, c) for r in range(a[1], b[1] + 1) for c in range(a[0], b[0] + 1)]
                pts = {int(p.get("idx")): p.find(C + "v").text for p in cache.findall(C + "pt")}
                fc = cache.find(C + "formatCode")
                is_date = fc is not None and re.search(r"[dmy]", fc.text or "", re.I) and kind == "cat"
                for i, (r, c) in enumerate(cells):
                    v = pts.get(i)
                    if v is None:
                        continue
                    cell = ws(sheet).cell(r, c)
                    if cache.tag == C + "numCache":
                        f = float(v)
                        if is_date:
                            cell.value = dt.datetime(1899, 12, 30) + dt.timedelta(days=f)
                            cell.number_format = "dd/mm/yyyy"
                        else:
                            cell.value = f
                    else:
                        cell.value = v

    wb.save(path)


def table_texts(path):
    rep = X.Report(path)
    side = X.sidebar_sections([t for t in rep.root.iter(X.W + "tbl")
                               if X.sidebar_sections(t, X.SIDEBAR_TITLES)][0], X.SIDEBAR_TITLES)
    out = {}
    for title, rows in side.items():
        for label, cells in rows:
            out[(title, label)] = [X.tc_text(c) for c in cells]
    for anchor in ("Summary", "Name"):
        for i, cells in enumerate(X.rows_of(X.anchored_tables(rep.root, anchor)[0])):
            out[(anchor, i)] = [X.tc_text(c) for c in cells]
    return out


def chart_points(path):
    out = {}
    with zipfile.ZipFile(path) as z:
        for n in z.namelist():
            if re.fullmatch(r"word/charts/chart\d+\.xml", n):
                root = etree.fromstring(z.read(n))
                for si, ser in enumerate(root.iter(X.C + "ser")):
                    for kind in ("cat", "val"):
                        ref, cache = X._cache_of(ser.find(X.C + kind))
                        if cache is not None:
                            out[(n, si, kind, ref.find(X.C + "f").text)] = {
                                p.get("idx"): float(p.find(X.C + "v").text) if cache.tag == X.C + "numCache"
                                else p.find(X.C + "v").text for p in cache.findall(X.C + "pt")}
    return out


def main():
    tmp = tempfile.mkdtemp()
    book = os.path.join(tmp, "Daily data-test.xlsx")
    build_book(NEW, book)

    # 1. suggest
    buf = io.StringIO()
    with redirect_stdout(buf):
        X.suggest(book, NEW)
    mapping = yaml.safe_load(buf.getvalue())
    sb = mapping["sidebar"]
    assert sb["Market performance"] == {"sheet": "Dashboard", "rows": "3-12", "label": "A",
                                       "values": ["B", "C", "D", "E"]}, sb["Market performance"]
    assert sb["Valuation"]["values"][:3] == ["C", "D", "E"], sb["Valuation"]
    vn = mapping["tables"]["VN30 table"]
    assert vn["sheet"] == "VN30" and set(vn["label"]) == {"A", "B"} and vn["values"][0] == "C", vn
    print("suggest: OK -", {k: (v or {}).get("rows") for k, v in sb.items()})

    # 2. fill an older report and compare with the newer one
    mapping["sidebar"]["Valuation"]["values"] = ["C", "D", "E"]       # the 4th report column is stray text
    mapping["tables"]["VN30 table"]["na_text"] = "N/A"
    mp = os.path.join(tmp, "map.yaml")
    yaml.safe_dump(mapping, open(mp, "w"))
    out = os.path.join(tmp, "out.docx")
    buf = io.StringIO()
    with redirect_stdout(buf):
        rc = X.main(["fill", book, OLD, mp, "-o", out, "-v"])
    log = buf.getvalue()
    a, b = table_texts(out), table_texts(NEW)
    diffs = [(k, a.get(k), b[k]) for k in b if a.get(k) != b[k]]
    # expected differences: the planted error cell keeps the OLD report's text,
    # and the Close row label (its date is not mapped in this test)
    allowed = {("Market performance", "HNX"), ("Summary", 2), ("Name", 7)}
    unexpected = [d for d in diffs if d[0] not in allowed]
    assert not unexpected, "\n".join(map(str, unexpected[:10]))
    assert "Requesting Data" in log and "NOT written" in log, log[-800:]
    assert a[("Name", 7)][22] == "N/A", a[("Name", 7)]
    hnx_old = table_texts(OLD)[("Market performance", "HNX")][3]
    assert a[("Market performance", "HNX")][3] == hnx_old, "error cell must keep the old text"
    print(f"fill tables: OK - {len(b) - len(diffs)} rows identical, planted #N/A cell refused (rc={rc})")

    pa, pb = chart_points(out), chart_points(NEW)
    def eq(x, y):
        if x.keys() != y.keys():
            return False
        return all(abs(x[i] - y[i]) <= 1e-12 * max(1, abs(y[i])) if isinstance(y[i], float) else x[i] == y[i]
                   for i in y)
    same = None
    # chart4 and chart5 both read Dashboard!C16:E20; chart4's cache came from an older 2025
    # workbook, so after a fill it matches chart5 (the workbook), not its old self.
    shared = [k for k in pb if k in pa and "chart4.xml" not in k[0]]
    same = [k for k in shared if eq(pa[k], pb[k])]
    assert shared and len(same) == len(shared), [k for k in shared if not eq(pa[k], pb[k])][:3]
    print(f"fill charts: OK - {len(same)}/{len(shared)} series ranges identical to the newer report")
    print("all checks passed")


if __name__ == "__main__":
    main()
