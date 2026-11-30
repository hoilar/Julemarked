"""Klargjør Funnet/svartebørsens ti bilder uten å endre spillkoblinger."""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/funnet'
ITEMS=[]

def opened(name):
 source=BASE/'originaler'/f'{name}.png'
 if (BASE/'originaler'/f'{name}-rettet.png').exists():source=BASE/'originaler'/f'{name}-rettet.png'
 im=Image.open(source).convert('RGBA')
 box=im.getchannel('A').point(lambda a:255 if a>=48 else 0).getbbox();assert box
 im=im.crop(box);im.putalpha(im.getchannel('A').point(lambda a:0 if a<24 else a));return im

def contained(name,size,pad=8):
 im=opened(name);im.thumbnail((size[0]-2*pad,size[1]-2*pad),Image.Resampling.NEAREST)
 out=Image.new('RGBA',size);out.alpha_composite(im,((size[0]-im.width)//2,(size[1]-im.height)//2));return out

def save(im,path,id):
 p=ROOT/'client/public/art'/path;p.parent.mkdir(parents=True,exist_ok=True);im.save(p)
 assert im.mode=='RGBA' and im.getpixel((0,0))[3]==0
 ITEMS.append({'id':id,'file':'client/public/art/'+path,'size':list(im.size),'bounds':list(im.getbbox())})

def boxes():
 base=Image.open(BASE/'originaler/kartong-reference.png').convert('RGBA');assert base.size==(384,384)
 box=base.getchannel('A').point(lambda a:255 if a>=48 else 0).getbbox()
 im=opened('kartong-teipet').resize((box[2]-box[0],box[3]-box[1]),Image.Resampling.NEAREST)
 out=base.copy();out.alpha_composite(im,box[:2]);out.putalpha(base.getchannel('A'))
 save(out,'kartong-teipet.png','kartong-teipet');assert out.getchannel('A').tobytes()==base.getchannel('A').tobytes()
 small=contained('kartong-liten',(256,256),8);save(small,'kartong-liten.png','kartong-liten')
 p=np.asarray(small);yy,xx=np.where((p[:,:,3]>128)&(np.indices(p.shape[:2])[0]>=int(small.getbbox()[3]*.8)))
 assert len(xx)>0
 x0,x1=int(xx.min()),int(xx.max()+1);bottom=small.getbbox()[3]
 sealed=opened('kartong-liten-teipet');width=x1-x0;height=round(sealed.height*width/sealed.width)
 if height>bottom-8:height=bottom-8
 sealed=sealed.resize((width,height),Image.Resampling.NEAREST);out=Image.new('RGBA',(256,256));out.alpha_composite(sealed,(x0,bottom-height))
 save(out,'kartong-liten-teipet.png','kartong-liten-teipet')
 assert out.getbbox()[3]==small.getbbox()[3]
 return {'largeCanvas':[384,384],'largeAlphaIdentical':True,'smallCanvas':[256,256],'smallBodyWidth':width,'smallBaseline':bottom}

def apps():
 frame=Image.open(BASE/'originaler/app-ramme-reference.png').getchannel('A').point(lambda a:255 if a>=128 else 0)
 outline=ImageChops.subtract(frame,frame.filter(ImageFilter.MinFilter(3)))
 for name,color in [('app-funnet','#eadcc6'),('app-svartebors','#1b2028')]:
  im=opened(name).resize((124,124),Image.Resampling.NEAREST)
  out=Image.new('RGBA',(128,128),color);out.alpha_composite(im,(2,2));out.paste('#38291f',(0,0,128,128),outline);out.putalpha(frame)
  save(out,f'telefon/{name}.png',name)

def logos():
 for name in ['funnet','svartebors']:
  im=contained(name+'-logo',(480,120),8);save(im,f'butikker/{name}-logo.png',name+'-logo')
  tab=im.resize((160,40),Image.Resampling.NEAREST);save(tab,f'butikker/{name}-fane.png',name+'-fane')

def proof():
 sheet=Image.new('RGB',(1200,1260),'#626879');d=ImageDraw.Draw(sheet)
 def paste(path,xy,size=None):
  im=Image.open(ROOT/'client/public/art'/path).convert('RGBA')
  if size:im.thumbnail(size,Image.Resampling.NEAREST)
  sheet.paste(im,xy,im)
 for i,name in enumerate(['kartong','kartong-teipet','kartong-liten','kartong-liten-teipet']):
  x=i*300+10;d.text((x,8),name,fill='white')
  box=Image.open(ROOT/f'client/public/art/{name}.png').convert('RGBA');bottom=box.getbbox()[3]
  box=box.resize((round(box.width*.7),round(box.height*.7)),Image.Resampling.NEAREST)
  sheet.paste(box,(x,310-round(bottom*.7)),box)
 d.text((12,318),'Kartonger: felles70% skala, alle pa samme grunnlinje.',fill='white')
 d.text((12,340),'teiprull - 128 og40px',fill='white');paste('verktoy/teiprull.png',(12,367));paste('verktoy/teiprull.png',(172,407),(40,40))
 for i,name in enumerate(['bank','handbok','funnet','svartebors']):
  x=340+i*200;d.text((x,340),name,fill='white')
  for y,size in [(367,128),(520,64),(610,32)]:paste(f'telefon/app-{name}.png',(x,y),(size,size))
 for i,name in enumerate(['funnet','svartebors']):
  x=12+i*595;d.text((x,682),name+' - lyst/morkt',fill='white')
  for y,bg in [(710,'#e7dfd1'),(870,'#151d29')]:
   d.rectangle((x,y,x+575,y+140),fill=bg);paste(f'butikker/{name}-logo.png',(x+40,y+10))
  d.text((x,1050),'160 x40 - fane',fill='white')
  for k,bg in enumerate(['#e7dfd1','#151d29']):
   xx=x+k*230;d.rectangle((xx,1080,xx+200,1140),fill=bg);paste(f'butikker/{name}-fane.png',(xx+20,1090))
 d.text((12,1200),'Appikonene har samme ramme og vises i128,64 og32px. Ingen spillkoblinger endret.',fill='white')
 sheet.save(BASE/'kontroll/oversikt.png')

if __name__=='__main__':
 alignment=boxes();save(contained('teiprull',(128,128),8),'verktoy/teiprull.png','teiprull');apps();logos();assert len(ITEMS)==10
 (BASE/'leveranse.json').write_text(json.dumps({'method':'Built-in image_gen; reused original cardboard and app-frame coordinates','runtimeBindingsChanged':False,'alignment':alignment,'items':ITEMS},ensure_ascii=False,indent=2),encoding='utf-8')
 proof();print('Ti bilder klargjort. Faste kartongkoordinater, felles appmaske ogto logo/fane-par.')
