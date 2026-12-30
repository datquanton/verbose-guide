"""Update the text, news, sidebar cells, close row and technical chart of a MAS daily Word report.
Usage: python3 -I edit_report.py SRC.docx SPEC.json OUT.docx
SPEC keys (all optional): title, body [one string per body paragraph after the title], news [[headline, text] x3],
news_source, close_label, close_value, sidebar [[section, row label, column, text]], image (path), image_rid."""
import json, sys, zipfile
sys.path.insert(0, "/home/user/verbose-guide/daily_report")
import excel_to_report as X
from PIL import Image
SRC, SPEC, OUT = sys.argv[1:4]
S = json.load(open(SPEC, encoding="utf8"))
W = X.W
WP = "{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
rep = X.Report(SRC)
body = rep.root.find(W + "body")
ptext = lambda p: "".join(t.text or "" for t in p.iter(W + "t"))
def settext(p, s):
    ts = list(p.iter(W + "t"))
    old = ptext(p)
    ts[0].text = s
    ts[0].set(X.XML_SPACE, "preserve")
    for t in ts[1:]:
        t.text = ""
    print(f"  {old[:60]!r} -> {s[:60]!r}")
cell = [t for t in body.findall(W + "tbl") if X.norm(X.tc_text(X.rows_of(t)[0][0])) == "VIETNAM STOCK MARKET"][0].findall(W + "tr")[1].find(W + "tc")
paras = [p for p in cell.findall(W + "p") if ptext(p).strip()]
want = ([S["title"]] if "title" in S else [ptext(paras[0])]) + S.get("body", [ptext(p) for p in paras[1:]])
assert len(want) == len(paras), (len(want), len(paras))
for p, s in zip(paras, want):
    if ptext(p) != s:
        settext(p, s)
top = body.findall(W + "p")
if "news" in S:
    assert ptext(top[7]).startswith("Source:")
    for k, (h, b) in enumerate(S["news"]):
        settext(top[1 + 2 * k], h)
        settext(top[2 + 2 * k], b)
if "close_label" in S:
    row = X.rows_of(X.anchored_tables(rep.root, "Summary")[0])[2]
    X.set_tc_text(row[0], S["close_label"])
    X.set_tc_text(row[1], S["close_value"])
n = 0
for tbl in [t for t in rep.root.iter(W + "tbl") if X.sidebar_sections(t, X.SIDEBAR_TITLES)]:
    secs = X.sidebar_sections(tbl, X.SIDEBAR_TITLES)
    for sec, label, col, text in S.get("sidebar", []):
        cells = [c for l, c in secs[sec] if X.key(l) == X.key(label)][0]
        X.set_tc_text(cells[col], text)
        n += 1
print("sidebar cells set (both copies):", n)
swap = {}
if "image" in S:
    rid = S.get("image_rid", "rId27")
    rels = rep.z.read("word/_rels/document.xml.rels").decode()
    import re
    part = "word/" + re.search(rf'<Relationship [^>]*?Id="{rid}"[^>]*?>', rels).group(0).split('Target="')[1].split('"')[0]
    assert part.endswith(".png")
    w, h = Image.open(S["image"]).size
    for d in rep.root.iter(WP + "inline", WP + "anchor"):
        bl = d.find(".//" + A + "blip")
        if bl is not None and bl.get(R + "embed") == rid:
            ext = d.find(WP + "extent")
            cx = int(ext.get("cx"))
            cy = round(cx * h / w)
            ext.set("cy", str(cy))
            for e in d.iter(A + "ext"):
                if e.get("cx"):
                    e.set("cx", str(cx)); e.set("cy", str(cy))
            for sr in list(d.iter(A + "srcRect")):
                sr.getparent().remove(sr)
    swap[part] = open(S["image"], "rb").read()
rep.save(OUT)
if swap:
    z = zipfile.ZipFile(OUT)
    items = [(i, swap.get(i.filename, z.read(i.filename))) for i in z.infolist()]
    z.close()
    with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as zo:
        for i, b in items:
            zo.writestr(i, b)
print("saved", OUT)
