"""Email layout from the day's Word report (text copied verbatim). Usage:
python3 -I build_email.py WORD.docx BASE_EMAIL.docx OUT.docx"""
import sys, re, copy, zipfile
from decimal import Decimal, ROUND_HALF_UP
import docx
from lxml import etree
from docx.document import Document as _D
from docx.table import _Cell, Table
from docx.text.paragraph import Paragraph
from docx.oxml.ns import qn
WORD, BASE, OUT = sys.argv[1:4]
wd=docx.Document(WORD)
cell=[re.sub(r'\s+',' ',p.text).strip() for p in wd.tables[1].rows[1].cells[0].paragraphs if p.text.strip()]
theme=cell[0]
vn30=[c for c in cell if c.startswith('Within the VN30')]; assert len(vn30)==1; vn30=vn30[0]
foreign=[c for c in cell if c.startswith('Foreign investors')]; assert len(foreign)==1; foreign=foreign[0]
narr=[c for c in cell[1:] if c not in (vn30,foreign)]
assert 'Liquidity reached' in narr[-1]
k=narr[-1].index('Liquidity reached'); liquidity=narr[-1][k:]
narr[-1]=narr[-1][:k].strip()
narr=[n for n in narr if n]
foreign=(foreign if foreign.endswith('.') else foreign+'.')+' Accordingly:'
news=[wd.paragraphs[i].text.strip() for i in (1,3,5)]
C='{http://schemas.openxmlformats.org/drawingml/2006/chart}'
s=etree.fromstring(zipfile.ZipFile(WORD).read('word/charts/chart1.xml')).findall('.//'+C+'ser')
def pts(c): return {int(p.get('idx')):p.find(C+'v').text for p in c.findall('.//'+C+'pt')}
cat=pts(s[0].find(C+'cat')); val=pts(s[0].find(C+'val'))
rows=[(cat[i],Decimal(val[i])) for i in sorted(cat) if val.get(i) not in (None,'')]
r0=lambda v:int(v.quantize(Decimal('1'),rounding=ROUND_HALF_UP))
infl=[(t,r0(v)) for t,v in sorted([r for r in rows if r[1]>0],key=lambda x:-x[1])][:5]
outf=[(t,r0(-v)) for t,v in sorted([r for r in rows if r[1]<0],key=lambda x:x[1])][:5]
def ib(p):
    el=p.element.body if isinstance(p,_D) else (p._tc if isinstance(p,_Cell) else p._element)
    for c in el.iterchildren():
        if c.tag==qn('w:p'): yield Paragraph(c,p)
        elif c.tag==qn('w:tbl'):
            for r in Table(c,p).rows:
                seen=set()
                for cl in r.cells:
                    if id(cl._tc) in seen: continue
                    seen.add(id(cl._tc)); yield from ib(cl)
def set0(p,t): p.runs[0].text=t; [setattr(r,'text','') for r in p.runs[1:]]
def setk(p,k,t): p.runs[k].text=t; [setattr(r,'text','') for r in p.runs[k+1:]]
d=docx.Document(BASE); P=list(ib(d))
assert P[12].text.strip()=="Short news" and P[10].runs[2].text.startswith("Net-inflows") and P[16].text.startswith("Please see")
set0(P[5],theme); set0(P[6],narr[0]); set0(P[7],liquidity); set0(P[8],vn30); set0(P[9],foreign)
setk(P[10],3,", ".join(f"{t} (VND{v:,}bn)" for t,v in infl)+".")
setk(P[11],3,", ".join(f"{t} (VND{v:,}bn)" for t,v in outf)+".")
for i,n in zip((13,14,15),news): setk(P[i],2,n)
# extra narrative paragraphs (the report has more than one before the liquidity line)
anchor=P[6]._p
for n in narr[1:]:
    new=copy.deepcopy(anchor); anchor.addnext(new); anchor=new
    q=Paragraph(new,P[6]._parent); set0(q,n)
# the template's page header holds a stray letter "T" and nothing else: clear it
for sec in d.sections:
    for hd in (sec.header, sec.first_page_header, sec.even_page_header):
        if hd.is_linked_to_previous: continue      # no header of its own: reading it would create one
        for p in hd.paragraphs:
            if p.text.strip()=='T':
                for r in p.runs: r.text=''
d.save(OUT); print('saved',OUT); print(infl, outf)
