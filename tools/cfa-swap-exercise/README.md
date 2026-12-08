# Mismatched swap exercise

Builds `/huong-dan/bai-tap-mismatched-swap/` (Vietnamese) and its `en/` page: an original exercise
on rolling a currency hedge with a mismatched FX swap, with a timeline that shows where each number
of the exhibit is used. **Built on this branch, not by the vault generator**, like the other pages
of the CFA tab.

Everything is in `build.py`: the numbers of the exercise (top of the file), the timeline drawing
(one SVG per language, written to `so-do/`), the page text in both languages, and the step that
puts the card on `/cfa/` and in the CFA section of both homepages. It needs no packages.

To rebuild (safe to re-run):

```bash
python3 tools/cfa-swap-exercise/build.py
```

Run it again after any vault `publish.sh` copy-in, which rewrites the homepages and would drop the
card. The exercise and its numbers are original; do not paste questions from mock exams or prep
providers into this page.
