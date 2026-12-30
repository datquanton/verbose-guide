#!/usr/bin/env python3
"""Fill the MAS daily Word report from the Bloomberg-linked Excel workbook.

Everything runs on the *saved* workbook (openpyxl reads the values Excel cached
at the last save), so no Excel, Bloomberg or Office is needed on the machine
that runs this.  The one manual step: open the workbook on the Bloomberg PC,
let the BDP/BDH formulas finish refreshing, save it.

What gets filled
  * Charts  - every chart in the report already records the workbook range it
              was drawn from (e.g. 'Foreign trading'!$G$5:$G$14).  `fill` reads
              those exact ranges and rewrites the chart data.  No mapping needed.
  * Tables  - the page-1 sidebar (Market performance, Valuation, Key rates, FX,
              trading values), the technical summary and the VN30 valuation table.
              Where each number lives in the workbook is set in a short YAML
              mapping file (see excel_map.yaml).  `suggest` drafts that file by
              matching the workbook against a report from the same day.

Commands
  scan     REPORT.docx                         what the report contains
  suggest  BOOK.xlsm REPORT.docx > map.yaml    draft the table mapping
  fill     BOOK.xlsm REPORT.docx MAP.yaml -o OUT.docx [--strict] [--dry-run]

Safety: a mapped cell holding a Bloomberg/Excel error (#N/A, "#N/A Requesting
Data...", #VALUE! ...) or an uncalculated formula is never written; the report
keeps its old text there and the cell is listed.  --strict stops instead.
"""
from __future__ import annotations

import argparse
import datetime as dt
import re
import sys
import zipfile
from decimal import Decimal, ROUND_HALF_UP

import openpyxl
import yaml
from lxml import etree
from openpyxl.utils import column_index_from_string, get_column_letter
from openpyxl.utils.datetime import to_excel

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
C = "{http://schemas.openxmlformats.org/drawingml/2006/chart}"
XML_SPACE = "{http://www.w3.org/XML/1998/namespace}space"


# ---------------------------------------------------------------------------
# Workbook
# ---------------------------------------------------------------------------
class Book:
    """Read-only view of the saved workbook's cached values and formats."""

    def __init__(self, path):
        self.path = path
        self.wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
        self._cache = {}

    def sheet(self, name):
        if name not in self.wb.sheetnames:
            raise KeyError(f"sheet '{name}' not in {self.path} (sheets: {', '.join(self.wb.sheetnames)})")
        return self.wb[name]

    def grid(self, sheet, min_row, max_row, min_col, max_col):
        """Cells as a list of rows, each a list of (value, number_format)."""
        key = (sheet, min_row, max_row, min_col, max_col)
        if key not in self._cache:
            ws = self.sheet(sheet)
            out = []
            for row in ws.iter_rows(min_row=min_row, max_row=max_row, min_col=min_col, max_col=max_col):
                cells = [(getattr(c, "value", None), getattr(c, "number_format", "General")) for c in row]
                cells += [(None, "General")] * (max_col - min_col + 1 - len(cells))
                out.append(cells)
            out += [[(None, "General")] * (max_col - min_col + 1)] * (max_row - min_row + 1 - len(out))
            self._cache[key] = out
        return self._cache[key]

    def ref(self, ref):
        """'Sheet'!$A$1:$B$9 -> (sheet, flat list of (value, fmt))."""
        sheet, a, b = parse_ref(ref)
        g = self.grid(sheet, a[1], b[1], a[0], b[0])
        return sheet, [c for row in g for c in row]

    def column(self, sheet, col, rows):
        ci = column_index_from_string(col)
        g = self.grid(sheet, rows[0], rows[1], ci, ci)
        return [r[0] for r in g]


def parse_ref(ref):
    m = re.fullmatch(r"(?:'((?:[^']|'')+)'|([^'!]+))!\$?([A-Z]+)\$?(\d+)(?::\$?([A-Z]+)\$?(\d+))?", ref.strip())
    if not m:
        raise ValueError(f"cannot read range {ref!r}")
    sheet = (m.group(1) or m.group(2)).replace("''", "'")
    c1, r1 = column_index_from_string(m.group(3)), int(m.group(4))
    c2, r2 = (column_index_from_string(m.group(5)), int(m.group(6))) if m.group(5) else (c1, r1)
    return sheet, (min(c1, c2), min(r1, r2)), (max(c1, c2), max(r1, r2))


def is_error(v):
    return isinstance(v, str) and v.strip().startswith("#")


def is_no_data(v):
    """Bloomberg's 'nothing to report' answers, as opposed to a refresh failure."""
    return isinstance(v, str) and re.fullmatch(r"#N/A( N/A| Field Not Applicable| No data)?", v.strip(), re.I) is not None


# ---------------------------------------------------------------------------
# Excel number formats -> display text (the subset daily data sheets use)
# ---------------------------------------------------------------------------
def _split_sections(fmt):
    out, cur, q = [], "", False
    for ch in fmt:
        if ch == '"':
            q = not q
        if ch == ";" and not q:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    return out + [cur]


def _literal(part):
    """Drop colours/conditions/padding, keep quoted and escaped literals."""
    part = re.sub(r"\[[^\]]*\]", "", part)
    part = re.sub(r"_.", "", part)
    part = re.sub(r"\*.", "", part)
    part = re.sub(r'"([^"]*)"', lambda m: m.group(1).replace("0", "\x00").replace("#", "\x01"), part)
    part = re.sub(r"\\(.)", r"\1", part)
    return part


_DATE_TOKENS = re.compile(r"yyyy|yy|mmmm|mmm|mm|m|dddd|ddd|dd|d|hh|h|ss|s|AM/PM", re.I)


def _is_date_format(fmt):
    body = re.sub(r'"[^"]*"|\[[^\]]*\]|\\.', "", fmt)
    return bool(re.search(r"[dmy]", body, re.I)) and not re.search(r"[0#]", body)


def _render_date(d, fmt):
    if isinstance(d, (int, float)):
        d = dt.datetime(1899, 12, 30) + dt.timedelta(days=float(d))
    if fmt in ("General", ""):
        fmt = "dd/mm/yyyy"
    fmt = re.sub(r"\[[^\]]*\]", "", _split_sections(fmt)[0])
    names = {"yyyy": f"{d.year:04d}", "yy": f"{d.year % 100:02d}", "mmmm": d.strftime("%B"),
             "mmm": d.strftime("%b"), "mm": f"{d.month:02d}", "m": str(d.month),
             "dddd": d.strftime("%A"), "ddd": d.strftime("%a"), "dd": f"{d.day:02d}", "d": str(d.day)}
    out = []
    for lit, esc, code in re.findall(r'"([^"]*)"|\\(.)|([^"\\]+)', fmt):
        if code:
            out.append(_DATE_TOKENS.sub(lambda m: names.get(m.group(0).lower(), ""), code))
        else:
            out.append(lit or esc)
    return "".join(out)


def render(value, fmt="General"):
    """Text Excel would show for `value` under number format `fmt`
    (negative zero is shown without a minus sign)."""
    fmt = fmt or "General"
    if value is None:
        return ""
    if isinstance(value, bool):
        return "TRUE" if value else "FALSE"
    if isinstance(value, (dt.datetime, dt.date)):
        return _render_date(value, fmt)
    if isinstance(value, str):
        return value
    if _is_date_format(fmt):
        return _render_date(value, fmt)
    if fmt == "@":
        return str(value)
    if fmt == "General":
        if float(value).is_integer() and abs(value) < 1e15:
            return str(int(value))
        return f"{value:.10g}"
    secs = _split_sections(fmt)
    v = float(value)
    neg_section = v < 0 and len(secs) > 1
    part = secs[1] if neg_section else secs[0]
    if v == 0 and len(secs) > 2:
        part = secs[2]
    if neg_section:
        v = abs(v)
    part = _literal(part)
    m = re.search(r"[#0?,]*[0#?](?:\.[0#?]*)?[,]*%?|\.[0#?]+%?", part)
    if not m:
        return part.replace("\x00", "0").replace("\x01", "#")
    core = m.group(0)
    pct = "%" in part
    if pct:
        v *= 100
    scale = len(core) - len(core.rstrip("%").rstrip(","))
    v /= 1000 ** scale
    num = core.rstrip("%").rstrip(",")
    ipart, _, dpart = num.partition(".")
    min_dec = dpart.count("0")
    max_dec = len(dpart)
    q = Decimal(str(v)).quantize(Decimal(1).scaleb(-max_dec), rounding=ROUND_HALF_UP)
    s = f"{abs(q):,.{max_dec}f}" if "," in ipart else f"{abs(q):.{max_dec}f}"
    if max_dec > min_dec and "." in s:
        whole, frac = s.split(".")
        frac = frac.rstrip("0")
        frac = frac + "0" * max(0, min_dec - len(frac))
        s = whole + ("." + frac if frac else "")
    if ipart.strip("#,?") == "" and s.startswith("0."):
        s = s[1:]
    sign = "-" if (q < 0 and not neg_section and q != 0) else ""
    out = part[: m.start()] + sign + s + part[m.end():]
    return out.replace("\x00", "0").replace("\x01", "#")


# ---------------------------------------------------------------------------
# Word tables
# ---------------------------------------------------------------------------
def norm(s):
    return re.sub(r"\s+", " ", (s or "").replace("\xa0", " ")).strip().upper()


def key(s):
    return re.sub(r"\s*\(.*\)$", "", norm(s if isinstance(s, str) else str(s)))


def tc_text(tc):
    return "".join(t.text or "" for t in tc.iter(W + "t"))


def set_tc_text(tc, text):
    ts = list(tc.iter(W + "t"))
    if ts:
        ts[0].text = text
        ts[0].set(XML_SPACE, "preserve")
        for t in ts[1:]:
            t.text = ""
        return
    p = tc.find(W + "p")
    if p is None:
        p = etree.SubElement(tc, W + "p")
    r = etree.SubElement(p, W + "r")
    mark = p.find(f"{W}pPr/{W}rPr")
    if mark is not None:
        rpr = etree.SubElement(r, W + "rPr")
        rpr.extend(etree.fromstring(etree.tostring(mark)))
    t = etree.SubElement(r, W + "t")
    t.text = text
    t.set(XML_SPACE, "preserve")


def rows_of(tbl):
    return [tr.findall(W + "tc") for tr in tbl.findall(W + "tr")]


def sidebar_sections(tbl, titles):
    """{title: [(label, [tc...]), ...]} for the sidebar table (one per copy)."""
    want = {norm(t): t for t in titles}
    out, cur = {}, None
    for cells in rows_of(tbl):
        texts = [tc_text(c) for c in cells]
        first = norm(texts[0]) if texts else ""
        if first in want and not any(t.strip() for t in texts[1:]):
            cur = want[first]
            out[cur] = []
            continue
        if cur is None:
            continue
        if len(cells) == 1:          # next single-cell heading (e.g. contacts) ends the section
            cur = None
            continue
        if first:
            out[cur].append((texts[0], cells))
    return out


def anchored_tables(root, anchor):
    a = norm(anchor)
    return [t for t in root.iter(W + "tbl") if rows_of(t) and rows_of(t)[0] and norm(tc_text(rows_of(t)[0][0])) == a]


# ---------------------------------------------------------------------------
# Mapping -> values
# ---------------------------------------------------------------------------
def _rows(spec):
    a, _, b = str(spec["rows"]).partition("-")
    return int(a), int(b or a)


def read_block(book, spec):
    """Rows of the mapped Excel block: [(label_text, [(value, fmt), ...]), ...]."""
    r1, r2 = _rows(spec)
    sheet = spec["sheet"]
    cols = spec["values"]
    labs = spec.get("label") or []
    labs = [labs] if isinstance(labs, str) else labs
    lab = [book.column(sheet, c, (r1, r2)) for c in labs]
    vals = [book.column(sheet, c, (r1, r2)) for c in cols]
    out = []
    for i in range(r2 - r1 + 1):
        texts = [render(*l[i]) for l in lab if l[i][0] not in (None, "")]
        out.append((texts, [v[i] for v in vals], r1 + i))
    return out


class Report:
    def __init__(self, path):
        self.path = path
        self.z = zipfile.ZipFile(path)
        self.root = etree.fromstring(self.z.read("word/document.xml"))
        self.charts = {n: etree.fromstring(self.z.read(n)) for n in sorted(self.z.namelist())
                       if re.fullmatch(r"word/charts/chart\d+\.xml", n)}

    def save(self, out):
        doc = etree.tostring(self.root, xml_declaration=True, encoding="UTF-8", standalone=True)
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zo:
            for it in self.z.infolist():
                if it.filename == "word/document.xml":
                    data = doc
                elif it.filename in self.charts:
                    data = etree.tostring(self.charts[it.filename], xml_declaration=True,
                                          encoding="UTF-8", standalone=True)
                else:
                    data = self.z.read(it.filename)
                zo.writestr(it, data)


class Log:
    def __init__(self):
        self.changed, self.same, self.errors, self.missing = [], 0, [], []

    def put(self, where, tc, value, fmt, override, strict, na_text=None):
        old = tc_text(tc)
        if value is None and not old.strip():
            self.same += 1
            return
        if is_no_data(value) and na_text is not None:
            value, fmt, override = na_text, "General", None
        elif is_error(value) or value is None:
            self.errors.append(f"{where}: {'empty' if value is None else repr(value)}")
            if strict:
                raise SystemExit(f"--strict: {where} holds {value!r}")
            return
        text = render(value, override or fmt)
        if old != text:
            set_tc_text(tc, text)
            self.changed.append(f"{where}: {old!r} -> {text!r}")
        else:
            self.same += 1


def fill_tables(book, rep, mapping, log, strict):
    root = rep.root
    side = mapping.get("sidebar") or {}
    if side:
        tables = [t for t in root.iter(W + "tbl") if sidebar_sections(t, side.keys())]
        if not tables:
            log.missing.append("sidebar: no table with those section titles")
        for copy_no, tbl in enumerate(tables, 1):
            secs = sidebar_sections(tbl, side.keys())
            for title, spec in side.items():
                if not spec or not spec.get("sheet"):
                    log.missing.append(f"sidebar '{title}': no workbook range in the mapping yet")
                    continue
                rows = {key(lab[0]): (vals, r) for lab, vals, r in read_block(book, spec) if lab and key(lab[0])}
                fmts = spec.get("formats") or [None] * len(spec["values"])
                alias = {key(k): v for k, v in (spec.get("aliases") or {}).items()}
                for label, cells in secs.get(title, []):
                    hit = rows.get(key(alias.get(key(label), label)))
                    if hit is None:
                        if copy_no == 1:
                            log.missing.append(f"sidebar '{title}' row '{label}': label not found in "
                                               f"{spec['sheet']}!{spec['label']}{spec['rows']}")
                        continue
                    vals, xrow = hit
                    for k, (v, f) in enumerate(vals):
                        col = 1 + k
                        if col >= len(cells):
                            break
                        where = f"sidebar/{title}/{label}/col{col} <- {spec['sheet']}!{spec['values'][k]}{xrow}"
                        log.put(where, cells[col], v, f, fmts[k] if k < len(fmts) else None, strict, spec.get('na_text'))
    for name, spec in (mapping.get("tables") or {}).items():
        if not spec or not spec.get("sheet"):
            log.missing.append(f"table '{name}': no workbook range in the mapping yet")
            continue
        tables = anchored_tables(root, spec["anchor"])
        if not tables:
            log.missing.append(f"table '{name}': no table starting with '{spec['anchor']}'")
            continue
        block = read_block(book, spec)
        wcols = spec["word_columns"]
        fmts = spec.get("formats") or [None] * len(wcols)
        for tbl in tables:
            rows = rows_of(tbl)
            if spec.get("match", "position") == "label":
                index = {key(l): (v, r) for ls, v, r in block for l in ls if key(l)}
                lcs = spec.get("word_label_column", 0)
                lcs = [lcs] if isinstance(lcs, int) else lcs
                targets = []
                for ri in range(spec.get("first_row", 0), len(rows)):
                    cells = rows[ri]
                    labs = [tc_text(cells[c]) for c in lcs if c < len(cells) and tc_text(cells[c]).strip()]
                    hit = next((key(l) for l in labs if key(l) in index), None)
                    lab = labs[0] if labs else ""
                    if hit:
                        targets.append((cells, *index[hit], lab))
                    elif lab.strip() and len(cells) > 3:
                        log.missing.append(f"table '{name}' row '{lab}': label not found in the workbook block")
            else:
                fr = spec["first_row"]
                targets = [(rows[fr + i], v, r, f"row{fr + i}") for i, (_, v, r) in enumerate(block)
                           if fr + i < len(rows)]
                if len(block) > len(rows) - fr:
                    log.missing.append(f"table '{name}': workbook has more rows than the report table")
            for cells, vals, xrow, label in targets:
                for k, wc in enumerate(wcols):
                    if wc >= len(cells) or k >= len(vals):
                        continue
                    v, f = vals[k]
                    where = f"{name}/{label}/col{wc} <- {spec['sheet']}!{spec['values'][k]}{xrow}"
                    log.put(where, cells[wc], v, f, fmts[k] if k < len(fmts) else None, strict, spec.get('na_text'))


# ---------------------------------------------------------------------------
# Charts: rewrite each series' cached data from the ranges it already names
# ---------------------------------------------------------------------------
def _cache_of(parent):
    if parent is None:
        return None, None
    for ref in ("numRef", "strRef"):
        r = parent.find(C + ref)
        if r is not None:
            return r, r.find(C + ("numCache" if ref == "numRef" else "strCache"))
    return None, None


def _write_cache(cache, items):
    ptc = cache.find(C + "ptCount")
    if ptc is None:
        ptc = etree.SubElement(cache, C + "ptCount")
    ptc.set("val", str(len(items)))
    for pt in cache.findall(C + "pt"):
        cache.remove(pt)
    for i, v in enumerate(items):
        if v is None:
            continue
        pt = etree.SubElement(cache, C + "pt")
        pt.set("idx", str(i))
        etree.SubElement(pt, C + "v").text = v


def _num(v):
    if isinstance(v, bool) or v is None or is_error(v):
        return None
    if isinstance(v, (dt.datetime, dt.date)):
        v = to_excel(v)
    if isinstance(v, (int, float)):
        return repr(float(v)) if not float(v).is_integer() else str(int(v))
    try:
        return repr(float(str(v).replace(",", "")))
    except ValueError:
        return None


def fill_charts(book, rep, log, only=None):
    for part, root in rep.charts.items():
        n = int(re.search(r"(\d+)\.xml$", part).group(1))
        if only and n not in only:
            continue
        for si, ser in enumerate(root.iter(C + "ser")):
            for kind in ("tx", "cat", "val"):
                ref, cache = _cache_of(ser.find(C + kind))
                if ref is None or cache is None or ref.find(C + "f") is None:
                    continue
                f = ref.find(C + "f").text
                try:
                    _, cells = book.ref(f)
                except (KeyError, ValueError) as e:
                    log.missing.append(f"chart{n} series{si} {kind}: {e}")
                    continue
                numeric = cache.tag == C + "numCache"
                items = [(_num(v) if numeric else (render(v, fm) if not is_error(v) and v is not None else None))
                         for v, fm in cells]
                bad = sum(1 for v, _ in cells if is_error(v))
                old = cache.find(C + "ptCount")
                _write_cache(cache, items)
                log.changed.append(f"chart{n} series{si} {kind} <- {f}: {len(items)} points"
                                   + (f" ({bad} error cells left blank)" if bad else "")
                                   + (f", was {old.get('val')}" if old is not None and old.get("val") != str(len(items)) else ""))


# ---------------------------------------------------------------------------
# scan / suggest
# ---------------------------------------------------------------------------
SIDEBAR_TITLES = ["Market performance", "Valuation", "Key rates", "FX", "Daily trading value (US$mn)",
                  "Daily foreign trading value (US$mn)"]


def scan(path):
    rep = Report(path)
    tbls = [t for t in rep.root.iter(W + "tbl") if sidebar_sections(t, SIDEBAR_TITLES)]
    print(f"Sidebar: {len(tbls)} copies (Word keeps a fallback copy of text boxes; both get filled)")
    if tbls:
        for title, rows in sidebar_sections(tbls[0], SIDEBAR_TITLES).items():
            print(f"  [{title}]")
            for label, cells in rows:
                print(f"     {label!r}: " + " | ".join(tc_text(c) for c in cells[1:]))
    for t in rep.root.iter(W + "tbl"):
        rows = rows_of(t)
        if not rows or len(rows) < 3 or t in tbls:
            continue
        first = tc_text(rows[0][0]).strip() if rows[0] else ""
        if norm(first) in ("SUMMARY", "NAME"):
            print(f"Table anchored '{first}': {len(rows)} rows")
            for ri, cells in enumerate(rows[: min(len(rows), 6)]):
                print(f"   row{ri}: " + " | ".join(f"{ci}:{tc_text(c)}" for ci, c in enumerate(cells) if tc_text(c).strip()))
    for part, root in rep.charts.items():
        print(f"{part}:")
        for si, ser in enumerate(root.iter(C + "ser")):
            fs = [e.text for e in ser.iter(C + "f")]
            cnt = ser.find(f".//{C}val//{C}ptCount")
            print(f"   series{si}: {' ; '.join(fs)}  ({cnt.get('val') if cnt is not None else '?'} points)")


def _num_text(s):
    s = (s or "").replace(",", "").replace("%", "").strip()
    try:
        return float(s), (len(s.split(".")[1]) if "." in s else 0)
    except ValueError:
        return None, 0


def _same(wtext, v, fmt):
    """Does workbook value v (format fmt) show as the report text wtext?"""
    if v is None or not wtext.strip():
        return False
    if render(v, fmt).strip() == wtext.strip():
        return True
    target, dec = _num_text(wtext)
    if target is None or isinstance(v, bool) or not isinstance(v, (int, float)):
        return False
    return any(abs(v * m - target) <= 0.5 * 10 ** -dec + 1e-9 for m in (1, 100))


def _locate(sheets, cands, wvals):
    """cands: per report row, the label texts it may appear under in the workbook.
    wvals: per report row, {report column: text}.  Tries every place the first
    labels occur, scores each window by how many numbers show exactly as in the
    report, and returns the best as a draft block spec."""
    index = {}
    for sname, grid in sheets.items():
        for ri, row in enumerate(grid):
            for ci, (v, f) in enumerate(row):
                if isinstance(v, str) and v.strip():
                    index.setdefault(key(v), []).append((sname, ri, ci))
    keys = [{key(x) for x in cs if x and x.strip()} for cs in cands]
    starts = {(sn, ri, ci) for ks in keys[:3] for k in ks for sn, ri, ci in index.get(k, [])}
    wcols = sorted({k for w in wvals for k in w})
    best = None
    for sname, r0, ci in starts:
        grid = sheets[sname]
        lo, hi = max(0, r0 - len(cands) - 5), min(len(grid), r0 + len(cands) + 5)
        v0 = grid[r0][ci][0]
        i0 = next(i for i, ks in enumerate(keys) if key(v0) in ks)
        found = {}
        for i, ks in enumerate(keys):
            hits = [rj for rj in range(lo, hi) if ci < len(grid[rj]) and isinstance(grid[rj][ci][0], str)
                    and key(grid[rj][ci][0]) in ks and rj not in found.values()]
            if hits:
                found[i] = min(hits, key=lambda rj: abs(rj - (r0 + i - i0)))
        if len(found) < max(1, len(cands) // 2):
            continue
        ncols = max(len(grid[r]) for r in found.values())
        picks, total = [], 0
        for k in wcols:
            bc, score = None, 0
            for cj in range(ncols):
                if cj == ci:
                    continue
                sc = sum(1 for i, ri in found.items() if k in wvals[i] and cj < len(grid[ri])
                         and _same(wvals[i][k], *grid[ri][cj]))
                if sc > score:
                    bc, score = cj, sc
            picks.append((k, bc, score))
            total += score
        cand = (total, len(found), sname, ci, found, picks)
        if best is None or cand[:2] > best[:2]:
            best = cand
    if best is None:
        return None
    total, n, sname, ci, found, picks = best
    grid = sheets[sname]
    labcols = [ci]
    for i, ri in found.items():                       # a second label column (e.g. names beside tickers)
        for c2, (v, _) in enumerate(grid[ri]):
            if c2 not in labcols and isinstance(v, str) and key(v) in keys[i]:
                labcols.append(c2)
    return {"sheet": sname, "rows": f"{min(found.values()) + 1}-{max(found.values()) + 1}",
            "label": [get_column_letter(c + 1) for c in labcols],
            "matched_rows": f"{n}/{len(cands)}", "picks": picks}


def _sheets(book):
    out = {}
    for ws in book.wb.worksheets:
        out[ws.title] = [[(c.value, getattr(c, "number_format", "General")) for c in row]
                         for row in ws.iter_rows(max_row=min(ws.max_row or 3000, 3000))]
    return out


def suggest(book_path, report_path):
    """Draft a mapping: find each report row label in the workbook, then the
    column whose values show exactly as the report's numbers.  The workbook and
    the report must be from the same day."""
    book, rep = Book(book_path), Report(report_path)
    sheets = _sheets(book)
    out = {"sidebar": {}, "tables": {}}
    notes = []
    tbls = [t for t in rep.root.iter(W + "tbl") if sidebar_sections(t, SIDEBAR_TITLES)]
    secs = sidebar_sections(tbls[0], SIDEBAR_TITLES) if tbls else {}
    for title in SIDEBAR_TITLES:
        rows = secs.get(title, [])
        r = _locate(sheets, [[lab] for lab, _ in rows],
                    [{k: tc_text(c) for k, c in enumerate(cells) if k > 0 and tc_text(c).strip()} for _, cells in rows])
        if not r:
            out["sidebar"][title] = None
            notes.append(f"sidebar '{title}': labels not found in the workbook")
            continue
        out["sidebar"][title] = {"sheet": r["sheet"], "rows": r["rows"], "label": r["label"][0],
                                 "values": [get_column_letter(b + 1) if b is not None else None for _, b, _ in r["picks"]]}
        notes.append(f"sidebar '{title}': {r['matched_rows']} rows found; value matches per column "
                     + ", ".join(f"{sc}" for _, _, sc in r["picks"]))
    for anchor, name, first, labcols in (("Summary", "Technical summary", 2, [0]), ("Name", "VN30 table", 2, [1, 0])):
        tl = anchored_tables(rep.root, anchor)
        if not tl:
            continue
        rows = rows_of(tl[0])[first:]
        rows = [r for r in rows if len(r) > 3]
        cands = [[tc_text(r[c]) for c in labcols if c < len(r)] for r in rows]
        wv = [{k: tc_text(c) for k, c in enumerate(r) if k not in labcols and tc_text(c).strip()} for r in rows]
        r = _locate(sheets, cands, wv)
        if not r:
            notes.append(f"{name}: labels not found in the workbook")
            continue
        keep = [(k, b) for k, b, sc in r["picks"] if b is not None]
        out["tables"][name] = {"anchor": anchor, "match": "label", "first_row": first,
                               "word_label_column": labcols, "sheet": r["sheet"], "rows": r["rows"],
                               "label": r["label"], "word_columns": [k for k, _ in keep],
                               "values": [get_column_letter(b + 1) for _, b in keep]}
        notes.append(f"{name}: {r['matched_rows']} rows found; value matches per column "
                     + ", ".join(f"{k}:{sc}" for k, _, sc in r["picks"]))
    out["charts"] = {"only": None}
    yaml.safe_dump(out, sys.stdout, sort_keys=False, allow_unicode=True, default_flow_style=None)
    print("\n# Draft - check each block. Match counts (rows whose value shows exactly as in the report):")
    for n in notes:
        print("#   " + n)


# ---------------------------------------------------------------------------
def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("scan")
    s.add_argument("report")
    g = sub.add_parser("suggest")
    g.add_argument("book")
    g.add_argument("report")
    f = sub.add_parser("fill")
    f.add_argument("book")
    f.add_argument("report")
    f.add_argument("mapping")
    f.add_argument("-o", "--out", required=True)
    f.add_argument("--strict", action="store_true", help="stop on any Bloomberg/Excel error cell")
    f.add_argument("--dry-run", action="store_true", help="list the changes, write nothing")
    f.add_argument("--no-charts", action="store_true")
    f.add_argument("--no-tables", action="store_true")
    f.add_argument("-v", "--verbose", action="store_true", help="list every changed cell")
    a = ap.parse_args(argv)
    if a.cmd == "scan":
        return scan(a.report)
    if a.cmd == "suggest":
        return suggest(a.book, a.report)
    mapping = yaml.safe_load(open(a.mapping, encoding="utf-8")) or {}
    book, rep, log = Book(a.book), Report(a.report), Log()
    if not a.no_tables:
        fill_tables(book, rep, mapping, log, a.strict)
    if not a.no_charts:
        charts = mapping.get("charts", {}) or {}
        fill_charts(book, rep, log, only=charts.get("only"))
    cells = [c for c in log.changed if not c.startswith("chart")]
    charts = [c for c in log.changed if c.startswith("chart")]
    print(f"table cells changed: {len(cells)}, unchanged: {log.same}; chart ranges refreshed: {len(charts)}")
    for line in (log.changed if a.verbose else charts):
        print("  " + line)
    if log.errors:
        print(f"\nNOT written - error or empty cells ({len(log.errors)}); the report keeps its old text:")
        for e in log.errors:
            print("  " + e)
    if log.missing:
        print(f"\nNot mapped / not found ({len(log.missing)}):")
        for m in log.missing:
            print("  " + m)
    if not a.dry_run:
        rep.save(a.out)
        print(f"\nsaved {a.out}")
    return 1 if (log.errors or log.missing) else 0


if __name__ == "__main__":
    sys.exit(main())
