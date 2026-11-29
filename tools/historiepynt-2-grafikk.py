"""Klargjør fire personlige dekorasjoner, lucialys og hostesaft."""
from pathlib import Path
import json
import importlib.util
import numpy as np
from PIL import Image, ImageDraw
from pixelify import pixelify

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/historiepynt-2'
JOBS=json.loads((BASE/'bestilling.json').read_text(encoding='utf-8'))['jobs']
POSITIONS={'h10-brudepar-kort':(1067,690),'h11-lucia-krans':(1190,795),'h12-vel-diplom':(401,675),'h12b-vel-pokal':(1295,305)}

def prepare():
 items=[]
 for j in JOBS:
  if not j['target']:continue
  im=Image.open(BASE/'originaler'/f'{j["id"]}.png').convert('RGBA')
  box=im.getchannel('A').point(lambda a:255 if a>=128 else 0).getbbox();assert box
  im=im.crop(box);size=tuple(j['size']);im.thumbnail((size[0]-4,size[1]-8),Image.Resampling.LANCZOS)
  im=pixelify(im,'varm',div=2);box=im.getchannel('A').getbbox();im=im.crop(box)
  y=0 if j['anchor']=='top' else size[1]-im.height if j['anchor']=='bottom' else (size[1]-im.height)//2
  result=Image.new('RGBA',size);result.alpha_composite(im,((size[0]-im.width)//2,y))
  path=ROOT/j['target'];path.parent.mkdir(parents=True,exist_ok=True);result.save(path)
  if j['anchor']=='top':assert result.getchannel('A').crop((0,0,size[0],1)).getextrema()[1]==255
  if j['anchor']=='bottom':assert result.getchannel('A').crop((0,size[1]-1,size[0],size[1])).getextrema()[1]==255
  items.append({'id':j['id'],'file':j['target'],'size':j['size'],'anchor':j['anchor'],'bounds':list(result.getbbox())})
 return items

def flame_centers(im):
 p=np.asarray(im).astype(float);r,g,b,a=[p[:,:,i] for i in range(4)];yy=np.indices(a.shape)[0]
 mask=(a>128)&(r>180)&(g>105)&(g<r*.95)&(b<g*.85)&(yy<im.height*.55)
 seen=set();components=[]
 for y,x in zip(*np.where(mask)):
  if (y,x) in seen:continue
  todo=[(y,x)];seen.add((y,x));pixels=[]
  while todo:
   cy,cx=todo.pop();pixels.append((cx,cy))
   for dy in [-1,0,1]:
    for dx in [-1,0,1]:
     q=(cy+dy,cx+dx)
     if 0<=q[0]<im.height and 0<=q[1]<im.width and q not in seen and mask[q]:seen.add(q);todo.append(q)
  if len(pixels)>=2:components.append(pixels)
 # Merge the small highlight/color clusters belonging to each candle flame by x proximity.
 groups=[]
 for component in sorted(components,key=lambda p:np.mean([q[0] for q in p])):
  center=np.mean(component,axis=0)
  if groups and abs(center[0]-np.mean(groups[-1],axis=0)[0])<8:groups[-1]+=component
  else:groups.append(component)
 centers=[]
 for group in groups:
  top=min(y for x,y in group)
  flame=[(x,y) for x,y in group if y<=top+4]
  centers.append(tuple(round(float(v)) for v in np.mean(flame,axis=0)))
 assert len(centers)==4,f'Expected four flame clusters; found {centers}'
 return centers

def glow(items):
 candle=Image.open(ROOT/'client/public/art/bodfront/h11-lucia-krans.png').convert('RGBA');centers=flame_centers(candle)
 source=Image.open(BASE/'originaler/lucia-glod-kilde.png').convert('RGBA')
 box=source.getchannel('A').point(lambda a:255 if a>=12 else 0).getbbox();source=source.crop(box).resize((24,26),Image.Resampling.LANCZOS)
 source.putalpha(source.getchannel('A').point(lambda a:round(a*.45)))
 alpha=np.asarray(source.getchannel('A'));py,px=np.where(alpha>=alpha.max()*.95)
 hot=(round(float(px.mean())),round(float(py.mean())))
 layer=Image.new('RGBA',candle.size)
 for x,y in centers:layer.alpha_composite(source,(x-hot[0],y-hot[1]))
 file='client/public/art/bodfront/h11b-lucia-krans-glod.png';layer.save(ROOT/file)
 items.append({'id':'h11b-lucia-krans-glod','file':file,'size':[80,110],'anchor':'same as base','base':'h11-lucia-krans','flameCenters':centers})
 preview=Image.new('RGB',(540,270),'#25283b');d=ImageDraw.Draw(preview)
 for i,lit in enumerate([False,True]):
  im=candle.copy()
  if lit:im.alpha_composite(layer)
  im=im.resize((160,220),Image.Resampling.NEAREST);preview.paste(im,(30+i*250,30),im);d.text((30+i*250,8),'Med lyslag' if lit else 'Uten lyslag',fill='white')
 preview.save(BASE/'kontroll/lucia-lys.png')
 return centers

def controls(items):
 sheet=Image.new('RGB',(1000,570),'#505769');d=ImageDraw.Draw(sheet)
 for i,item in enumerate(items):
  im=Image.open(ROOT/item['file']).convert('RGBA');im.thumbnail((230,230));x=i%4*250;y=i//4*285
  sheet.paste(im,(x+(240-im.width)//2,y+25),im);d.text((x+5,y+250),item['id'],fill='white')
 sheet.save(BASE/'kontroll/oversikt.png')
 spec=importlib.util.spec_from_file_location('previous',ROOT/'tools/historiepynt-grafikk.py');old=importlib.util.module_from_spec(spec);spec.loader.exec_module(old)
 for street in ['bakgate','sidegate','hovedgate']:
  im=Image.open(ROOT/f'client/public/art/bod/{street}-front.png').convert('RGBA')
  for name in ['h01-kvist-engel','h03-direktor-skilt','h04-berg-hjerte','h07-nora-lykt','h08-vibe-ringlys']:
   im.alpha_composite(Image.open(ROOT/f'client/public/art/bodfront/{name}.png').convert('RGBA'),old.POSITIONS[name])
  for name,pos in POSITIONS.items():im.alpha_composite(Image.open(ROOT/f'client/public/art/bodfront/{name}.png').convert('RGBA'),pos)
  im.alpha_composite(Image.open(ROOT/f'client/public/art/bod/prisliste-{street}.png').convert('RGBA'),(663,660))
  im.save(BASE/f'kontroll/{street}-med-historiepynt.png')
 fronts=Image.new('RGB',(1536,342),'#30394a')
 for i,street in enumerate(['bakgate','sidegate','hovedgate']):
  im=Image.open(BASE/f'kontroll/{street}-med-historiepynt.png').convert('RGBA').resize((512,342),Image.Resampling.LANCZOS);fronts.paste(im,(i*512,0),im)
 fronts.save(BASE/'kontroll/boder-med-historiepynt.png')
 bottle=Image.open(ROOT/'client/public/art/goods/hostesaft.png');bottle.resize((40,40),Image.Resampling.NEAREST).save(BASE/'kontroll/hostesaft-40.png')

if __name__=='__main__':
 items=prepare();centers=glow(items);assert len(items)==6;controls(items)
 (BASE/'leveranse.json').write_text(json.dumps({'date':'2026-11-29','method':'Built-in image_gen; same warm palette and two-pixel grid as H1-H8','runtimeBindingsChanged':False,'flameCenters':centers,'items':items},ensure_ascii=False,indent=2),encoding='utf-8')
 print('Seks filer klare med faste festepunkter og fire justerte lysglodpunkter.')
