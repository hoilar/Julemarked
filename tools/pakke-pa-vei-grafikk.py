"""Klargjør leveringsbilen og kontrollerer den på faktiske dag-/nattbakgrunner."""
from pathlib import Path
import json
from PIL import Image, ImageDraw

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/pakke-pa-vei'
sourcepath=BASE/'originaler/pakke-pa-vei.png'
if (BASE/'originaler/pakke-pa-vei-rettet.png').exists():sourcepath=BASE/'originaler/pakke-pa-vei-rettet.png'
source=Image.open(sourcepath).convert('RGBA')
box=source.getchannel('A').point(lambda a:255 if a>=40 else 0).getbbox();assert box
pad=max(2,round(source.width*.015));box=(max(0,box[0]-pad),max(0,box[1]-pad),min(source.width,box[2]+pad),min(source.height,box[3]+pad))
source=source.crop(box);source.thumbnail((176,112),Image.Resampling.NEAREST)
work=Image.new('RGBA',(192,128));work.alpha_composite(source,((192-source.width)//2,(128-source.height)//2));work.save(BASE/'pakke-pa-vei-192.png')
sprite=work.resize((96,64),Image.Resampling.NEAREST);small=sprite.resize((48,32),Image.Resampling.NEAREST)
target=ROOT/'client/public/art/ikoner/pakke-pa-vei.png';target.parent.mkdir(parents=True,exist_ok=True);sprite.save(target);sprite.save(BASE/'pakke-pa-vei.png');small.save(BASE/'pakke-pa-vei-48.png')
sheet=Image.new('RGB',(840,715),'#505769');draw=ImageDraw.Draw(sheet)
for row,name in enumerate(['dag','natt']):
 bg=Image.open(ROOT/f'client/public/art/bg/marked-{name}.jpg').convert('RGB').resize((400,225),Image.Resampling.LANCZOS)
 for col,icon in enumerate([sprite,small]):
  panel=bg.copy();panel.paste(icon,((400-icon.width)//2,200-icon.height),icon);x=10+col*420;y=30+row*260
  sheet.paste(panel,(x,y));draw.text((x,y-20),f'{name} - {icon.width} x {icon.height} px',fill='white')
night=Image.open(ROOT/'client/public/art/bg/marked-natt.jpg').convert('RGB').crop((700,0,1300,180)).resize((400,120),Image.Resampling.LANCZOS)
for col,icon in enumerate([sprite,small]):
 panel=night.copy();panel.paste(icon,((400-icon.width)//2,(120-icon.height)//2),icon);x=10+col*420
 sheet.paste(panel,(x,565));draw.text((x,540),'Lys kontur mot mork nattehimmel',fill='white')
sheet.save(BASE/'kontroll/dag-og-natt.png')
assert sprite.size==(96,64) and sprite.mode=='RGBA' and sprite.getpixel((0,0))[3]==0
(BASE/'leveranse.json').write_text(json.dumps({'id':'pakke-pa-vei','file':'client/public/art/ikoner/pakke-pa-vei.png','size':[96,64],'workSize':[192,128],'proofSize':[48,32],'bounds':sprite.getbbox(),'direction':'right','runtimeBindingsChanged':False,'method':'Built-in image_gen','prompt':'prompt.txt'},ensure_ascii=False,indent=2),encoding='utf-8')
print('96x64 RGBA,192x128 arbeidskopi,48x32 kontroll, dag/natt og morkhimmel kontrollert.')
