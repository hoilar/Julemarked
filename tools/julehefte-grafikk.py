"""Klargjør det grønne juleheftet og sammenligner det med de andre heftene."""
from pathlib import Path
import json
from PIL import Image, ImageDraw

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/julehefte'
im=Image.open(BASE/'originaler/julehefte.png').convert('RGBA')
box=im.getchannel('A').point(lambda a:255 if a>=48 else 0).getbbox();assert box
im=im.crop(box);im.putalpha(im.getchannel('A').point(lambda a:0 if a<24 else a));im.thumbnail((112,112),Image.Resampling.NEAREST)
canvas=Image.new('RGBA',(128,128));canvas.alpha_composite(im,((128-im.width)//2,(128-im.height)//2))
canvas.save(ROOT/'client/public/art/verktoy/julehefte.png');canvas.save(BASE/'julehefte.png')
canvas.resize((64,64),Image.Resampling.NEAREST).save(BASE/'julehefte-64.png')
sheet=Image.new('RGB',(600,340),'#626879');d=ImageDraw.Draw(sheet)
for i,name in enumerate(['julebakst','julehefte','kundesalgsboka']):
 src=Image.open(ROOT/f'client/public/art/verktoy/{name}.png').convert('RGBA');x=12+i*200
 d.text((x,10),name,fill='white');sheet.paste(src,(x,35),src)
 small=src.resize((64,64),Image.Resampling.NEAREST);sheet.paste(small,(x,215),small)
d.text((12,185),'64 px',fill='white');sheet.save(BASE/'kontroll/sammenligning.png')
assert canvas.size==(128,128) and canvas.mode=='RGBA' and canvas.getpixel((0,0))[3]==0
(BASE/'leveranse.json').write_text(json.dumps({'id':'julehefte','file':'client/public/art/verktoy/julehefte.png','size':[128,128],'bounds':canvas.getbbox(),'gameSize':[2,2],'proofSize':[64,64],'runtimeBindingsChanged':False,'mode':'Built-in image_gen','prompt':'prompt.txt'},ensure_ascii=False,indent=2),encoding='utf-8')
print('Juleheftet: 128x128 transparent PNG; kontrollark i128 og64px.')
