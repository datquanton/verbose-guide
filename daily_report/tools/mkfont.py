import sys
from fontTools.ttLib import TTFont
src, out, family, sub, weight = sys.argv[1:6]
f=TTFont(src); f.flavor=None
n=f['name']
for rec in list(n.names):
    if rec.nameID in (1,2,4,6,16,17): n.removeNames(nameID=rec.nameID)
full=f"{family} {sub}" if sub!='Regular' else family
ps=(family+'-'+sub).replace(' ','')
for nid,val in ((1,family),(2,sub),(4,full),(6,ps),(16,family),(17,sub)):
    n.setName(val,nid,3,1,0x409); n.setName(val,nid,1,0,0)
os2=f['OS/2']; os2.usWeightClass=int(weight)
os2.fsSelection = (os2.fsSelection & ~0b1100001) | (0b100000 if sub=='Bold' else 0b1000000)
f['head'].macStyle = 1 if sub=='Bold' else 0
f.save(out); print('ok',out)
