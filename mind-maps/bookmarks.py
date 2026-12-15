"""Replace the PDF's automatic outline with a short, clean one for the reader's sidebar.
usage: bookmarks.py FILE.pdf   (called by build.js; needs pypdf)"""
import sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import Fit

pdf = sys.argv[1]
BOOKS = [('Asset Allocation', 'The Voyage'), ('Portfolio Construction', 'The Tower'), ('Performance Measurement', 'The Race'),
         ('Derivatives and Risk Management', 'The Control Room'), ('Ethical and Professional Standards', 'The Staircase'),
         ('Portfolio Management Pathway', 'The Metro')]
r = PdfReader(pdf); w = PdfWriter(); w.append(r, import_outline=False)
assert len(w.pages) == 39, len(w.pages)
add = lambda title, page, parent=None, **k: w.add_outline_item(title, page - 1, parent=parent, fit=Fit.fit(), **k)
add('How to use these maps', 1); add('The atlas and the two-week rotation', 2); add('Six walks to read aloud', 3)
maps = add('The six maps', 4, is_open=True)
MAP = [4, 6, 8, 10, 12, 13]   # each map; books other than 5 are followed by their page in words
for i, (t, nick) in enumerate(BOOKS):
    m = add(f'Book {i + 1} · {t} ({nick})', MAP[i], maps)
    if i != 4: add('In words', MAP[i] + 1, m)
add('Stem decoder', 15); add('The route in action: six worked stems', 16); add('Eight formula families', 17); add('Look-alikes', 18); add('Decision grids (2×2)', 19); add('Fun side: where the formulas came from', 21)
practice = add('Practice sheets', 27, is_open=True)
add('Route drill', 27, practice)
for level, first in ((1, 28), (2, 34)):
    g = add(f'Recall sheets, level {level}', first, practice, is_open=False)
    for i, (t, nick) in enumerate(BOOKS): add(f'Book {i + 1} · {nick}', first + i, g)
w.page_mode = '/UseOutlines'
w.write(pdf)
print('bookmarks written')
