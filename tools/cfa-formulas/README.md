# CFA Level III formula page

Builds `/huong-dan/cong-thuc-cfa-cap-3/` (Vietnamese) and its `en/` page: the Level III formulas by
curriculum book and chapter, each with a one-sentence explanation, with twelve flow charts and
twelve diagrams. **Built on this branch, not by the vault
generator**, like the other pages of the CFA tab.

| File | What |
|---|---|
| `formulas.md` | The formulas: one `# Book`, one `## Chapter`, one table per chapter. Math goes between `$...$` (KaTeX). `@note <key>` prints a sentence from `text.js` |
| `why.md` | One sentence per formula: what it solves for, how, and its basis. Same order as `formulas.md`; the build stops if a formula has no sentence or a sentence has no formula |
| `sym.md` | What each letter in a formula stands for, printed as a “Where” line under the expression. Same keys as `why.md`; the build stops if a formula with symbols has no entry |
| `flows.py` | Draws the twelve flow charts (`so-do/flow-*.svg`) that show how the formulas feed one another |
| `text.js` | Every word on the page in Vietnamese and English, and the diagram blocks: which chapter each follows, its colour-coded formula and its caption |
| `game.js` | The flashcard game at the end of the page (flip cards and quick fire). It reads its cards from the formula tables on the page; score and mastery stay in the visitor's browser |
| `build.js` | Writes both pages, then puts the card on `/cfa/` and in the CFA section of both homepages |

Diagrams are the SVG files in `huong-dan/cong-thuc-cfa-cap-3/so-do/`. Their colours match the
`\textcolor` terms in `text.js`; change both together. KaTeX's stylesheet and fonts are in
`katex/` beside the page, so the page needs no outside server.

To rebuild (safe to re-run):

```bash
npm install --no-save katex@0.16.11
```

```bash
python3 tools/cfa-formulas/flows.py huong-dan/cong-thuc-cfa-cap-3/so-do
```

```bash
node tools/cfa-formulas/build.js
```

Run it again after any vault `publish.sh` copy-in: that rewrites the homepages and would drop the
card. Formula names, chapter titles, the explanatory sentences and diagram labels stay in English in both versions, because
the exam is in English. The private wealth chapter is not on the page.
