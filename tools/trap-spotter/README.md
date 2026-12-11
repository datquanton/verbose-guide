# Trap Spotter

Builds `/huong-dan/tro-choi-bay-cong-thuc/` (Vietnamese interface) and its `en/` page: a game in which
each item shows a worked CFA Level III calculation with one classic mistake, or none, and the player
names the trap. **Built on this branch, not by the vault generator**, like the other pages of the CFA tab.

- `game.js` holds the whole game: the curriculum map (book and module of each trap), the formula
  families, the 47 traps with their rules, a generator for each trap that makes fresh numbers every
  round, the items where the working is correct, and the vi/en interface text. Item content is in
  English on both pages, as in the exam. Edit traps here only.
- `game.css` styles the game on the site's colour tokens, so light and dark themes follow the site.
- `build.py` copies both next to the pages (`tro-choi.js`, `tro-choi.css`, with a content hash in the
  links so browsers pick up changes), writes the two pages, and puts the card on `/cfa/` and in the
  CFA section of both homepages. It counts the traps from `game.js` for the page text.
- The handwriting font Kalam (SIL Open Font License 1.1, licence in `font/LICENSE-OFL.txt`) is
  served from the page folder. It came from the npm package `@fontsource/kalam@5.1.0`.

To rebuild (safe to re-run; no packages needed):

```bash
python3 tools/trap-spotter/build.py
```

Pass the path to the package's `files/` folder as an argument only to replace the font files.
Run it again after any vault `publish.sh` copy-in, which rewrites the homepages and would drop the
card. Progress (best score per desk, traps caught) is kept in the visitor's browser under the key
`cfa3-trap-spotter`. Questions and numbers are original; do not paste questions from mock exams or
prep providers into the game.
