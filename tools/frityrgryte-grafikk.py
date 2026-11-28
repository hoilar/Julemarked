"""Klargjør frityrserien med faste masker for tilstandene og glasurlag."""
from pathlib import Path
import json
from PIL import Image, ImageDraw, ImageChops
import numpy as np

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/frityrgryte'
MANIFEST=[]

def opened(name):
 source=BASE/'originaler'/f'{name}.png'
 if (BASE/'originaler'/f'{name}-rettet.png').exists():source=BASE/'originaler'/f'{name}-rettet.png'
 im=Image.open(source).convert('RGBA')
 box=im.getchannel('A').point(lambda a:255 if a>=48 else 0).getbbox();assert box
 im=im.crop(box);im.putalpha(im.getchannel('A').point(lambda a:0 if a<24 else a));return im

def fit(name,size,pad=8):
 im=opened(name);im.thumbnail((size[0]-pad*2,size[1]-pad*2),Image.Resampling.NEAREST)
 out=Image.new('RGBA',size);out.alpha_composite(im,((size[0]-im.width)//2,(size[1]-im.height)//2));return out

def match(name,base):
 box=base.getbbox();im=opened(name).resize((box[2]-box[0],box[3]-box[1]),Image.Resampling.NEAREST)
 out=Image.new('RGBA',base.size);out.alpha_composite(im,box[:2]);return out

def save(im,path,id):
 target=ROOT/'client/public/art'/path;target.parent.mkdir(parents=True,exist_ok=True);im.save(target)
 MANIFEST.append({'id':id,'file':'client/public/art/'+path,'size':list(im.size),'bounds':list(im.getbbox())})
 if im.size==(128,128):
  d=BASE/'kontroll/40px';d.mkdir(exist_ok=True);im.resize((40,40),Image.Resampling.NEAREST).save(d/f'{id}.png')

def machines():
 base=Image.open(BASE/'frityrgryte-grunn.png').convert('RGBA');save(base,'maskiner/frityrgryte.png','frityrgryte')
 mask=Image.new('L',base.size);draw=ImageDraw.Draw(mask)
 draw.polygon([(74,86),(206,86),(217,144),(207,154),(73,154),(63,144)],fill=255)
 draw.ellipse((175,35,194,57),fill=255)
 (BASE/'lag').mkdir(exist_ok=True);mask.save(BASE/'lag/maskin-endringsomrade.png')
 frames=[base]
 for name in ['frityrgryte-pa','frityrgryte-steker']:
  candidate=match(name,base)
  out=Image.composite(candidate,base,mask);out.putalpha(base.getchannel('A'))
  save(out,f'maskiner/{name}.png',name);frames.append(out)
  outside=np.asarray(mask)==0
  assert np.array_equal(np.asarray(base)[outside],np.asarray(out)[outside])
 frames[0].save(BASE/'kontroll/maskintilstander.gif',save_all=True,append_images=frames[1:],duration=900,loop=0,disposal=2)
 for name in ['frityrgryte-inn','frityrgryte-ut']:
  tray=fit(name,(512,512),20)
  if name=='frityrgryte-inn':
   # Insert the existing opaque, quiet metal material beneath the unchanged generated rim.
   material=Image.open(BASE/'originaler/innmat-materiale.png').convert('RGBA').crop((96,96,416,416)).resize((352,352),Image.Resampling.NEAREST)
   material.putalpha(255)
   insert=Image.new('RGBA',(512,512));insert.alpha_composite(material,(80,80))
   inside=Image.new('L',(512,512));d=ImageDraw.Draw(inside)
   d.polygon([(98,80),(414,80),(432,100),(432,412),(412,432),(98,432),(80,414),(80,100)],fill=255)
   tray=Image.composite(insert,tray,inside)
   assert tray.getchannel('A').crop((110,110,402,402)).getextrema()[0]==255
  save(tray,f'innmat/{name}.png',name)

def donuts():
 base=Image.open(BASE/'smultring-grunn.png').convert('RGBA')
 base.putalpha(base.getchannel('A').point(lambda a:255 if a>=128 else a));save(base,'goods/smultring.png','smultring')
 base.save(BASE/'lag/smultring-grunn.png')
 mask=base.getchannel('A');area=Image.new('L',base.size,255);d=ImageDraw.Draw(area)
 # Preserve the lower crust and original alpha/hole; glaze remains a separate overlay.
 for y in range(84,128):d.line((0,y,127,y),fill=max(0,round(255*(96-y)/12)))
 allowed=ImageChops.multiply(mask.point(lambda a:255 if a==255 else 0),area)
 for color in ['rod','gronn','hvit','gull']:
  name='smultring-'+color;candidate=match(name,base);layer=candidate.copy()
  layer.putalpha(ImageChops.multiply(candidate.getchannel('A'),allowed))
  out=base.copy();out.alpha_composite(layer);out.putalpha(mask)
  rebuilt=base.copy();rebuilt.alpha_composite(layer);assert rebuilt.tobytes()==out.tobytes()
  layer.save(BASE/'lag'/f'{name}-glasurlag.png');save(out,f'goods/{name}.png',name)
  assert out.getchannel('A').tobytes()==mask.tobytes()
  assert out.crop((0,97,128,128)).tobytes()==base.crop((0,97,128,128)).tobytes()

def ingredients():
 save(Image.open(BASE/'olje-grunn.png').convert('RGBA'),'ravarer/olje.png','olje')
 base=fit('glasur-rod',(128,128));save(base,'ravarer/glasur-rod.png','glasur-rod')
 for color in ['gronn','hvit','gull']:
  name='glasur-'+color;out=match(name,base);out.putalpha(base.getchannel('A'));save(out,f'ravarer/{name}.png',name)

def proof():
 sheet=Image.new('RGB',(1200,1090),'#626879');d=ImageDraw.Draw(sheet)
 for i,name in enumerate(['frityrgryte','frityrgryte-pa','frityrgryte-steker']):
  im=Image.open(ROOT/f'client/public/art/maskiner/{name}.png');x=i*380+12;d.text((x,8),name,fill='white');sheet.paste(im,(x,30),im)
 for i,name in enumerate(['frityrgryte-inn','frityrgryte-ut']):
  im=Image.open(ROOT/f'client/public/art/innmat/{name}.png');im.thumbnail((250,250));x=i*290+20;d.text((x,325),name,fill='white');sheet.paste(im,(x,345),im)
 names=['smultring','smultring-rod','smultring-gronn','smultring-hvit','smultring-gull']
 for i,name in enumerate(names):
  im=Image.open(ROOT/f'client/public/art/goods/{name}.png');x=i*235+14;d.text((x,615),name,fill='white');sheet.paste(im,(x,637),im)
  sm=im.resize((40,40),Image.Resampling.NEAREST);sheet.paste(sm,(x+145,680),sm)
 for i,name in enumerate(['olje','glasur-rod','glasur-gronn','glasur-hvit','glasur-gull']):
  im=Image.open(ROOT/f'client/public/art/ravarer/{name}.png');x=i*235+14;d.text((x,820),name,fill='white');sheet.paste(im,(x,842),im)
  sm=im.resize((40,40),Image.Resampling.NEAREST);sheet.paste(sm,(x+145,884),sm)
 d.text((14,1010),'Varer og ravarer er ogsa vist i40px. Glasurlag leveres separat i lag/.',fill='white')
 sheet.save(BASE/'kontroll/oversikt.png')

if __name__=='__main__':
 machines();donuts();ingredients();assert len(MANIFEST)==15
 (BASE/'leveranse.json').write_text(json.dumps({'mode':'Built-in image_gen with three reused earlier bases','runtimeBindingsChanged':False,'items':MANIFEST},ensure_ascii=False,indent=2),encoding='utf-8')
 proof();print('15 bilder klargjort; faste maskinhus, identisk smultringalfa og separate glasurlag.')
