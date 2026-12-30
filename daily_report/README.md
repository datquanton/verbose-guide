# Daily Report automation — Good Morning Vietnam (Mobile EN)

Automates turning the daily **MAS Word report** + market data into the updated
**`DailyReport_Mobile_EN` PowerPoint** deck — text, tables **and** charts —
with no Microsoft Office and no network-share access required.

## How the deck is wired (why this is the approach)

| Part of the deck | Source | How it's updated |
|---|---|---|
| Theme, OHLC table, VN-Index row, narrative, liquidity line, VN30 lists, trading value, foreign flow, short news | the **Word `.docx`** (text + tables) | `python-pptx`, run-level text edits (formatting preserved) |
| 6 charts (contributors, foreign flows, P/E band, VN vs US$/VND, bond yields, interbank) | the **Word `.docx`'s embedded charts** | chart **cache XML** copied across directly (`lxml`) |

The deck's charts are **native PowerPoint charts** whose data is OLE-linked to an
external workbook (`\\10.0.16.23\...\Daily data-*.xlsm`); the deck stores a
*cached* copy of each series for display. Because the link is external,
`python-pptx`'s `chart.replace_data()` fails — so this tool edits the cached
`<c:cat>`/`<c:val>` values in the chart XML instead, which works **headlessly**
(server/cron/cloud), independent of the share.

## Where the chart numbers come from — the Word doc itself

The same MAS Word report **embeds those six charts as native OOXML**
(`word/charts/chartN.xml`) with full cached data — the authoritative daily
figures. So the charts need **no external feed**: the tool copies each embedded
Word chart's series straight into the matching deck chart. Swappable via
`--chart-source`:

- **`word`** (default) — copy the 6 charts from the Word report's embedded
  charts. No workbook, no connector, no manual transcription. Mapping
  (deck slide → Word chart) lives in `SLIDE_TO_WORDCHART`.
- **`csv`** — drop daily CSVs in a folder (formats below).
- **`fiinquant`** — pull from the **FiinQuant** connector (stub in `chart_data.py`;
  authorize the connector first via claude.ai settings or `/mcp`).
- **`none`** — text/tables only; charts left untouched.

## Usage

```bash
pip install python-pptx python-docx lxml

# text/tables + all 6 charts, straight from the Word report (default):
python automate_daily_report.py \
    --word     Daily_MAS_YYYYMMDD.docx \
    --template DailyReport_Mobile_EN_template.pptx \
    --out      DailyReport_Mobile_EN_YYYYMMDD.pptx

# text/tables only (leave charts as-is):
python automate_daily_report.py ... --chart-source none

# after a template redesign, re-check shape addressing:
python automate_daily_report.py --template TEMPLATE.pptx --inspect
```

Use the previous day's deck as the `--template` (it carries the chart history
the time-series charts append onto).

## CSV formats (see `data_sample/`)

`timeseries.csv` — one row per chart key; appends today's point:
```
pe_band,2026-06-30,15.2,11.48,13.59,15.69,17.80,19.90   # P/E,-2SD,-1SD,Avg,+1SD,+2SD
vnindex_fx,2026-06-30,1860.01,26120                       # VN-INDEX, US$/VND
bond_yields,2026-06-30,2.25,2.70,3.02,3.24               # 2Y,5Y,7Y,10Y
interbank,2026-06-30,4.90,5.20                            # O/N, 1-week
```
`contributors.csv` — 10 rows: `ticker,index_impact,one_d_change`
`foreign_flows.csv` — 10 rows: `ticker,flow,net_flow`

## Two deployment shapes

- **A — Windows + PowerPoint (closest to current process):** keep the linked
  `.xlsm`; update it (openpyxl/xlwings or its existing macros), then refresh the
  deck's links via PowerPoint COM (`pywin32`: open → `UpdateLinks()` → save).
  This script still does the text/tables. No chart-cache editing needed.
- **B — Headless (this tool):** no Office, no share. Pull data → `python-pptx`
  for text/tables + chart-cache rewrite. Runs on a schedule anywhere.

## Maintenance notes

- **Addressing** is by `(slide_index, shape_id)` in `apply_text()` and chart
  index in `TS_CHARTS`/`CAT_CHARTS`. If the template layout changes, re-run
  `--inspect` and update those maps.
- **FX rate** for the US$ trading-value cell defaults to `26.278` (the deck's own
  implied rate); override with `--fx-rate`.
- **Narrative** (slide 1, 2 lines) is auto-written from the data as a factual
  baseline — this is the natural spot to add an editorial sentence by hand.
- Charts not fed by the provider are **left unchanged** (no stale-but-wrong data
  silently written).

---

# Excel → Word report: `excel_to_report.py`

Fills the **MAS daily Word report** (`Daily_MAS_YYYYMMDD.docx`) with every number
and chart from the Bloomberg workbook **`Daily data-2026_8.xlsm`**. It reads the
values Excel saved in the file, so it needs no Excel, Bloomberg or Office on the
machine that runs it.

| Report part | Workbook source | Set up |
|---|---|---|
| 9 charts (foreign flows, contributors, P/E band, regional valuation, VN vs US$/VND, VN vs MSCI EM, bond yields, interbank) | the ranges each chart already names, e.g. `'Foreign trading'!$F$5:$H$14`, `Source!$AW$3:$AW$3656` | none |
| Sidebar: Market performance, Valuation, Key rates, FX, trading values | `Dashboard!A3:E47` | `excel_map.yaml` |
| Table 1. VN30 key valuation metrics | `Dashboard!K4:AH35` (names and tickers included, so VN30 changes carry over) | `excel_map.yaml` |

Not filled: the commentary text, the header date, and the technical summary
(Resistance / Support are analyst calls; `excel_map.yaml` shows how to wire the close).

## Daily use

1. On the Bloomberg PC, open `Daily data-2026_8.xlsm`, let the formulas finish
   refreshing (no `#N/A Requesting Data...` left), type today's VND trading value
   in `Dashboard!B39:B41` as usual, **save**.
2. Run:

```bash
pip install openpyxl lxml pyyaml          # once
python daily_report/excel_to_report.py fill "Daily data-2026_8.xlsm" Daily_MAS_20261229.docx daily_report/excel_map.yaml -o Daily_MAS_20261229_filled.docx
```

It prints how many cells and chart ranges changed, then lists anything it would
not write:

- a mapped cell holding `#N/A`, `#REF!`, `#N/A Requesting Data...` or nothing at all
  keeps the report's old text and is listed (`--strict` stops instead);
- a report row whose label is not in the workbook block is listed.

Other options: `--dry-run` (list only), `-v` (every changed cell), `--no-charts`,
`--no-tables`.

## If the workbook layout changes

- `python daily_report/excel_to_report.py scan REPORT.docx` lists every table row and every chart range in the report.
- `python daily_report/excel_to_report.py suggest BOOK.xlsm REPORT.docx` drafts a new
  `excel_map.yaml` by finding each report label in the workbook and the column whose
  values show exactly as the report's numbers (use a workbook and report from the same day).
- Rows are matched by label; `aliases` in `excel_map.yaml` covers labels that differ
  (`US$/VND` in the report is `USD/VND` in the workbook).
- Numbers use the workbook cell's own number format; `formats:` in a block overrides it.

Test: `python daily_report/tests/test_excel_to_report.py` builds a workbook from one
report, then checks `suggest` finds the layout, `fill` into an older report
reproduces the newer one, and planted `#N/A` cells are refused.
