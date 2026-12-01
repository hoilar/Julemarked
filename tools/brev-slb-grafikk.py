"""Klargjør det offisielle SLB-brevet og lager sammenligning med dokumentene."""
from pathlib import Path
import json
from PIL import Image, ImageDraw

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/brev-slb'
source=BASE/'originaler/brev-slb.png'
if (BASE/'originaler/brev-slb-rettet.png').exists():source=BASE/'originaler/brev-slb-rettet.png'
im=Image.open(source).convert('RGBA')
box=im.getchannel('A').point(lambda a:255 if a>=40 else 0).getbbox();assert box
margin=max(2,round(im.width*.01));box=(max(0,box[0]-margin),max(0,box[1]-margin),min(im.width,box[2]+margin),min(im.height,box[3]+margin))
im=im.crop(box);im.thumbnail((224,224),Image.Resampling.NEAREST)
work=Image.new('RGBA',(256,256));work.alpha_composite(im,((256-im.width)//2,(256-im.height)//2));work.save(BASE/'brev-slb-256.png')
canvas=work.resize((128,128),Image.Resampling.NEAREST);canvas.save(ROOT/'client/public/art/verktoy/brev-slb.png');canvas.save(BASE/'brev-slb.png')
canvas.resize((48,48),Image.Resampling.NEAREST).save(BASE/'brev-slb-48.png')
sheet=Image.new('RGB',(630,350),'#626879');d=ImageDraw.Draw(sheet)
for i,name in enumerate(['notat','skjenkebevilling','brev-slb']):
 src=Image.open(ROOT/f'client/public/art/verktoy/{name}.png').convert('RGBA');x=12+i*210
 d.text((x,10),name,fill='white');sheet.paste(src,(x,38),src)
 small=src.resize((48,48),Image.Resampling.NEAREST);sheet.paste(small,(x,222),small)
d.text((12,190),'48 px',fill='white');sheet.save(BASE/'kontroll/sammenligning.png')
assert canvas.mode=='RGBA' and canvas.size==(128,128) and canvas.getpixel((0,0))[3]==0
(BASE/'leveranse.json').write_text(json.dumps({'id':'brev-slb','file':'client/public/art/verktoy/brev-slb.png','size':[128,128],'workSize':[256,256],'gameSize':[2,2],'proofSize':[48,48],'bounds':canvas.getbbox(),'runtimeBindingsChanged':False,'method':'Built-in image_gen','prompt':'prompt.txt'},ensure_ascii=False,indent=2),encoding='utf-8')
print('SLB-brev:128px transparent PNG,256px arbeidskopi,48px kontroll ved siden av dokumentreferansene.')
