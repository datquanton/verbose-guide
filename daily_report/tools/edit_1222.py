import sys, zipfile, json
from lxml import etree
SRC, IMG, OUT, TXT = sys.argv[1:5]
T=json.load(open(TXT, encoding='utf8'))
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
WP='{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}'
A='{http://schemas.openxmlformats.org/drawingml/2006/main}'
R='{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
z=zipfile.ZipFile(SRC)
root=etree.fromstring(z.read('word/document.xml'))
def ptext(p): return ''.join(t.text or '' for t in p.iter(W+'t'))
def settext(p, s):
    ts=list(p.iter(W+'t')); assert ts
    ts[0].text=s; ts[0].set('{http://www.w3.org/XML/1998/namespace}space','preserve')
    for t in ts[1:]: t.text=''
# body-cell paragraphs, matched by their current opening words
body={'Washed out by the tide':'title',
      'The VN-Index closed at 1,618.7':'p1',
      'The index opened slightly higher':'p2',
      'Within the VN30 basket':'vn30',
      'Foreign investors were net':'foreign'}
done=set()
for p in root.iter(W+'p'):
    t=ptext(p)
    for k,v in body.items():
        if t.startswith(k) and v not in done:
            settext(p, T[v]); done.add(v)
assert done==set(body.values()), done
# short news: top-level body paragraphs 1..6
bp=root.find(W+'body').findall(W+'p')
assert ptext(bp[7]).startswith('Source:'), ptext(bp[7])
for i,k in zip(range(1,7),['h1','b1','h2','b2','h3','b3']): settext(bp[i], T[k])
# technical chart image (rId27 -> media/image4.png): new picture, keep width, fit height
from PIL import Image
w,h=Image.open(IMG).size
n=0
for d in root.iter(WP+'inline', WP+'anchor'):
    bl=d.find('.//'+A+'blip')
    if bl is None or bl.get(R+'embed')!='rId27': continue
    ext=d.find(WP+'extent'); cx=int(ext.get('cx')); cy=round(cx*h/w)
    ext.set('cy',str(cy))
    for e in d.iter(A+'ext'):
        if e.get('cx')==str(cx): e.set('cy',str(cy))
    for sr in d.iter(A+'srcRect'): sr.getparent().remove(sr)
    n+=1
assert n==1, n
png=open(IMG,'rb').read()
data=etree.tostring(root, xml_declaration=True, encoding='UTF-8', standalone=True)
zo=zipfile.ZipFile(OUT,'w',zipfile.ZIP_DEFLATED)
for it in z.infolist():
    b=z.read(it.filename)
    if it.filename=='word/document.xml': b=data
    elif it.filename=='word/media/image4.png': b=png
    zo.writestr(it,b)
zo.close(); print('saved',OUT,'img',w,h)
