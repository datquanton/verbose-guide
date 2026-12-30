"""Daily VN-Index candlestick + volume image for the technical-chart slot.
Usage: python3 -I daily_chart.py OHLCV.csv OUT.png [WIDTH HEIGHT]   (csv: date,open,high,low,close,volume)"""
import csv, sys, datetime as dt
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
SRC, OUT = sys.argv[1:3]
W, H = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (885, 542)
rows = [(dt.date.fromisoformat(r[0]), *map(float, r[1:])) for r in csv.reader(open(SRC)) if r and r[0][:2] == "20"]
BG, GRID, INK, MUTED, UP, DN = "#161B22", "#262D36", "#E6E9EE", "#98A2B0", "#1FA06A", "#F6465D"
plt.rcParams["font.family"] = ["Inter", "DejaVu Sans"]
fig, ax = plt.subplots(figsize=(W / 100, H / 100), dpi=200, facecolor=BG)
fig.subplots_adjust(left=0.012, right=0.925, top=0.90, bottom=0.07)
ax.set_facecolor(BG)
lo, hi = min(r[3] for r in rows), max(r[2] for r in rows)
base = lo - (hi - lo) * 0.30
vmax = max(r[5] for r in rows)
for i, (d, o, h, l, c, v) in enumerate(rows):
    col = UP if c >= o else DN
    ax.vlines(i, l, h, color=col, lw=0.8, zorder=3)
    ax.bar(i, max(abs(c - o), 0.6), bottom=min(o, c), width=0.68, color=col, zorder=4)
    ax.bar(i, v / vmax * (hi - lo) * 0.24, bottom=base, width=0.68, color=col, alpha=0.45, zorder=2)
last, prev = rows[-1], rows[-2]
col = UP if last[4] >= prev[4] else DN
ax.axhline(last[4], color=col, lw=0.7, ls=(0, (2, 3)), zorder=1)
ax.set_xlim(-1.5, len(rows) + 1.5)
ax.set_ylim(base, hi + (hi - lo) * 0.03)
ticks, seen = [], set()
for i, r in enumerate(rows):
    m = (r[0].year, r[0].month)
    if m not in seen:
        seen.add(m)
        ticks.append((i, r[0].strftime("%b")))
ax.set_xticks([t[0] for t in ticks], [t[1] for t in ticks])
ax.yaxis.tick_right()
ax.set_yticks([y for y in range(1000, 2600, 50) if lo - 25 <= y <= hi + 5])
ax.yaxis.set_major_formatter(lambda y, _: f"{y:,.0f}")
ax.tick_params(colors=MUTED, labelsize=7.5, length=0)
ax.grid(color=GRID, lw=0.6)
ax.set_axisbelow(True)
for s in ax.spines.values():
    s.set_visible(False)
ax.annotate(f"{last[4]:,.2f}", (1.0, last[4]), xycoords=("axes fraction", "data"), xytext=(3, 0), textcoords="offset points",
            va="center", fontsize=7.5, color="white", weight="bold", bbox=dict(boxstyle="square,pad=0.25", fc=col, ec="none"), annotation_clip=False, zorder=9)
chg = last[4] - prev[4]
fig.text(0.015, 0.945, "VN-Index, daily", color=INK, fontsize=10, weight="bold", va="center")
fig.text(0.155, 0.945, f"{last[0]:%b} {last[0].day}, {last[0].year}   Close {last[4]:,.1f}   {chg:+.1f} ({chg / prev[4] * 100:+.1f}%)   "
         f"Matched volume {last[5] / 1e6:,.0f}mn shares", color=MUTED, fontsize=8, va="center")
fig.savefig(OUT, dpi=200, facecolor=BG)
print("saved", OUT, len(rows), "sessions", rows[0][0], "to", last[0])
