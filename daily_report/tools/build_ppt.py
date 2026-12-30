"""Build the mobile deck from the day's Word report. Usage:
python3 -I build_ppt.py BASE.pptx WORD.docx PHOTO OUT.pptx SPEC.json"""
import sys, re, io, json, zipfile, importlib.util
from pptx import Presentation
from pptx.enum.dml import MSO_THEME_COLOR
from pptx.dml.color import RGBColor
from lxml import etree
import docx
BASE, WORD, PHOTO, OUT, SPEC = sys.argv[1:6]
S=json.load(open(SPEC, encoding='utf8'))
spec=importlib.util.spec_from_file_location('A','/home/user/verbose-guide/daily_report/automate_daily_report.py')
A=importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
wd=docx.Document(WORD)
cell=[re.sub(r'\s+',' ',p.text).strip() for p in wd.tables[1].rows[1].cells[0].paragraphs if p.text.strip()]
THEME=cell[0]
liq=[c[c.index('Liquidity reached'):] for c in cell[1:] if 'Liquidity reached' in c]
assert len(liq)==1; liq=liq[0]
news=[wd.paragraphs[i].text.strip() for i in (1,3,5)]
# sidebar lines (document order)
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
root=etree.fromstring(zipfile.ZipFile(WORD).read('word/document.xml'))
lines=[''.join(t.text or '' for t in p.iter(W+'t')).strip() for p in root.iter(W+'p')]
lines=[l for l in lines if l]
i0=lines.index('Market performance', 1)  # first full sidebar copy (index 0 is the concatenated fallback)
mp={}; names=['VN INDEX','HNX','UPCOM','MSCI EM','NIKKEI','HANG SENG','KOSPI','FTSE','S&P 500','NASDAQ']
for n in names:
    k=lines.index(n, i0); mp[n]=lines[k+1:k+5]
k=lines.index('Daily trading value (US$mn)', i0)
tv={n:lines[lines.index(n,k)+1:lines.index(n,k)+4] for n in ('VN-INDEX','HNX','UPCOM')}
# technical-chart image (rId27) and its caption
z=zipfile.ZipFile(WORD)
rels=z.read('word/_rels/document.xml.rels').decode()
img=re.search(r'Id="rId27"[^>]*Target="([^"]+)"', rels).group(1)
chart_png=z.read('word/'+img)
src=lines[lines.index('VN-INDEX TECHNICAL CHART')+1]
assert src.startswith('Source'), src

prs=Presentation(BASE)
def shp(si,i): return [s for s in prs.slides[si].shapes if s.shape_id==i][0]
def setp(para,t,k=0):
    para.runs[k].text=t
    for r in para.runs[k+1:]: r.text=''
# slide 0
d=shp(0,7).text_frame.paragraphs[0]; d.runs[0].text=S['date']; d.runs[1].text='2026'
setp(shp(0,32).text_frame.paragraphs[0], THEME)
t=shp(0,40).table
for r,(v,pc) in enumerate(S['ohlc'],1):
    setp(t.cell(r,1).text_frame.paragraphs[0], v)
    para=t.cell(r,2).text_frame.paragraphs[0]; setp(para, pc)
    f=para.runs[0].font.color
    x=float(pc.rstrip('%'))
    if x<0: f.rgb=RGBColor(0xFF,0,0)
    elif x>0: f.theme_color=MSO_THEME_COLOR.ACCENT_6
    else: f.rgb=RGBColor(0x00,0x42,0x7A)
ar=shp(0,39); up=S['up']
ar.rotation=180 if up else 0
ar.fill.solid(); ar.fill.fore_color.rgb=RGBColor(0x00,0xB0,0x50) if up else RGBColor(0xFF,0,0)
t=shp(0,2).table
for r in range(1,len(t.rows)):
    n=t.cell(r,0).text.strip(); assert n in mp, n
    for c,v in enumerate(mp[n],1): setp(t.cell(r,c).text_frame.paragraphs[0], v)
# slide 1
setp(shp(1,7).text_frame.paragraphs[0], THEME)
setp(shp(1,2).text_frame.paragraphs[0], S['narrative'])
setp(shp(1,3).text_frame.paragraphs[0], S['caption'])
sp=shp(1,9).text_frame.paragraphs[0]; sp.runs[0].text='Source: '; setp(sp, src.split(':',1)[1].strip(), 1)
def repoint_fit(slide, pic, blob, frame):
    _, rId = slide.part.get_or_add_image_part(io.BytesIO(blob))
    bl=pic._element.find('.//{http://schemas.openxmlformats.org/drawingml/2006/main}blip')
    bl.set('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed', rId)
    for sr in pic._element.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}srcRect'): sr.getparent().remove(sr)
    from PIL import Image
    w,h=Image.open(io.BytesIO(blob)).size
    L,T,FW,FH=frame; ar=w/h
    if FW/FH>ar: nh=FH; nw=int(FH*ar)
    else: nw=FW; nh=int(FW/ar)
    pic.left=L+(FW-nw)//2; pic.top=T+(FH-nh)//2; pic.width=nw; pic.height=nh
repoint_fit(prs.slides[1], shp(1,5), chart_png, S['chart_frame'])
# slide 2
tb=shp(2,3).text_frame.paragraphs
setp(tb[0], liq); setp(tb[1], ': '+', '.join(S['vn30_up']), 2); setp(tb[2], ': '+', '.join(S['vn30_dn']), 1)
t=shp(2,4).table
for r in range(2,5):
    n=t.cell(r,0).text.strip()
    for c,v in enumerate(tv[n],1): setp(t.cell(r,c).text_frame.paragraphs[0], v)
shp(2,4).top=S['table_top']
# slide 4
fr=shp(4,3).text_frame.paragraphs[0].runs
fr[0].text=S['foreign'][0]; fr[1].text=S['foreign'][1]; fr[4].text=S['foreign'][2]
# slide 5
nb=shp(5,3).text_frame.paragraphs
for k,h in enumerate(news): setp(nb[k], h)
for pa in nb[3:]:
    for r in pa.runs: r.text=''
repoint_fit(prs.slides[5], shp(5,13), open(PHOTO,'rb').read(), S['photo_frame'])
A.update_charts_from_word(prs, WORD)
# P/E band slide: keep the latest P/E inside the plot (the template's fixed axis minimum can sit above it)
pe=[sh for sh in prs.slides[6].shapes if sh.has_chart][0].chart
pts=[v for se in pe.plots[0].series for v in se.values if v is not None]
pe_axis=pe.value_axis
if pe_axis.minimum_scale is not None and min(pts)<pe_axis.minimum_scale:
    print('P/E axis minimum', pe_axis.minimum_scale, '->', int(min(pts))-1, '(lowest value %.1f)'%min(pts)); pe_axis.minimum_scale=int(min(pts))-1
prs.save(OUT); print('saved', OUT, '| theme:', THEME, '| src:', src, '| news:', news)
