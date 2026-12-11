# Nghiên cứu cổ phiếu Việt Nam: website

This branch is the website at vneconomy.site (Vercel project `equity-research-thesis-to-portfolio`, production branch `site`).
Do not edit it here: it is generated in the owner's research vault (`Workshop/Deliverables/research-site-build/`, `publish.sh`) and copied in.

| Path | What |
|---|---|
| `/` and `/en/` | Homepages (Vietnamese, English), one heading per section |
| `/vi-mo/` | Macro |
| `/nganh/` | Sector reports, banks included, **grouped by industry** (`en/` for English). The index, the homepage industry row and the "same industry" links are built by `tools/industry-index/build.py` from `sections.json`; add a row there for each new report. See `tools/industry-index/README.md` |
| `/ket-qua-kinh-doanh/` | Earnings reviews |
| `/assets/` | House stylesheet and script shared by every page |
| `/huong-dan/` | Guides |
| `/danh-muc/` | Portfolio consultant (interactive tool; `en/` for English). **Hand-built on this branch, not generated**: register it with the site generator before the next `publish.sh`, or the copy-in may drop it and the homepage links to it. See `danh-muc/README.md` |
| `/nganh/*-mirae-11-2026/`, `/nganh/mirae-asset-11-2026/` | Mirae Asset coverage: milestones, drivers and cushion for 44 stocks in six industry reports plus an overview (Vietnamese; `en/` for English). **Built on this branch by `tools/mirae-coverage/build.py`, not by the vault generator** (not yet registered there: the vault was not reachable from the session that built them). After any `publish.sh` copy-in, run `python3 tools/mirae-coverage/build.py`: it rebuilds these pages, their homepage card and the industry-grouped `/nganh/` index (safe to re-run). See `tools/mirae-coverage/README.md` |
| `/cfa/`, `/huong-dan/cong-thuc-cfa-cap-3/` | CFA tab. The Level III formula page (formulas by book and chapter with a one-sentence explanation each, twelve flow charts, twelve diagrams; `en/` for English) is **built on this branch by `tools/cfa-formulas/build.js`, not by the vault generator**. After any `publish.sh` copy-in, run `node tools/cfa-formulas/build.js`: it rebuilds the page and restores its cards on `/cfa/` and both homepages (safe to re-run). See `tools/cfa-formulas/README.md` |
| `/huong-dan/bai-tap-mismatched-swap/` | CFA tab: an original exercise on rolling a currency hedge with a mismatched FX swap, with a timeline (`en/` for English). **Built on this branch by `tools/cfa-swap-exercise/build.py`**; run it again after any `publish.sh` copy-in to restore its cards. See `tools/cfa-swap-exercise/README.md` |
| `/huong-dan/tro-choi-bay-cong-thuc/` | CFA tab: Trap Spotter, a game of marking worked Level III calculations and naming the classic mistake (47 traps, desks by book; `en/` for English). **Built on this branch by `tools/trap-spotter/build.py`** from `tools/trap-spotter/game.js` and `game.css`; run it again after any `publish.sh` copy-in to restore its cards. See `tools/trap-spotter/README.md` |
| other folders | Redirects only, for links shared before pages moved |

Every report sits at `/<section>/<topic>-<period>/` (for example `/nganh/chung-khoan-3q26/`); a second language is a subfolder (`en/`).

Personal research, not investment advice. Updated 2026-12-11.
