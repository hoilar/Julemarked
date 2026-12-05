"""Tidsuret med støpsel i: klipper støpselet fra grenuttak-1.png, snur det (ledningen ned) og setter det i
kontaktene på tidsur.png. Lager tidsur-venstre, -hoyre og -begge. Kjør fra tools/: py tidsur-plugg.py"""
import sys; sys.path.insert(0, '.'); sys.dont_write_bytecode = True
from PIL import Image
from collections import deque
A='../client/public/art/elektro/'
S=A
src=Image.open(A+'grenuttak-1.png').convert('RGBA').crop((36,0,84,78))
px=src.load(); W,H=src.size
lum=lambda p:0.3*p[0]+0.59*p[1]+0.11*p[2]
dark=lambda p:p[3]>0 and lum(p)<125
# sammenhengende mørke piksler fra ledningen øverst
seen=set(); q=deque((x,0) for x in range(W) if dark(px[x,0]))
seen.update(q)
while q:
    x,y=q.popleft()
    for nx,ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if 0<=nx<W and 0<=ny<H and (nx,ny) not in seen and dark(px[nx,ny]) and (ny>=34 or 16<=nx<=32): seen.add((nx,ny)); q.append((nx,ny))
plug=Image.new('RGBA',src.size)
for (x,y) in seen: plug.putpixel((x,y),px[x,y])
# fyll hull inni støpselet (lyse høylys)
for y in range(H):
    xs=[x for x in range(W) if (x,y) in seen]
    if xs:
        for x in range(min(xs),max(xs)+1):
            if (x,y) not in seen and px[x,y][3]>0 and y>34: plug.putpixel((x,y),px[x,y])
plug=plug.crop(plug.getbbox()).rotate(180)
k=float(sys.argv[1]) if len(sys.argv)>1 else 1.5
plug=plug.resize((round(plug.width*k),round(plug.height*k)),Image.NEAREST)
base=Image.open(A+'tidsur.png').convert('RGBA')
# kontaktene: finn mørke hull-par i nedre del
centers=[(86,190),(168,190)]
def put(im,c):
    # støpselhodet (nå nederst etter rotasjon er ledningen nederst): sentrer hodet på kontakten
    head_h=round(40*k)
    hb=plug.crop((0,0,plug.width,head_h)).getbbox(); hc=(hb[0]+hb[2])//2
    im.alpha_composite(plug,(c[0]-hc, c[1]-head_h//2))
outs=[]
for name,which in (('venstre',[0]),('hoyre',[1]),('begge',[0,1])):
    tmp=Image.new('RGBA',(256,400)); tmp.alpha_composite(base,(0,0))
    for j in which: put(tmp,centers[j])
    im=tmp.crop((0,0,256,256)); im.save(A+f'tidsur-{name}.png',optimize=True); outs.append(im)
print('lagret tidsur-venstre/hoyre/begge.png')
