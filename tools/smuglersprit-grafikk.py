"""Klargjør plastflaska og kontrollerer den mot andre sprit-/medisinvarer."""
from pathlib import Path
import json
from PIL import Image, ImageDraw
from pixelify import pixelify

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/smuglersprit'
im=Image.open(BASE/'originaler/smuglersprit.png').convert('RGBA')
box=im.getchannel('A').point(lambda a:255 if a>=128 else 0).getbbox();assert box
im=im.crop(box);im.thumbnail((112,112),Image.Resampling.LANCZOS);im=pixelify(im,'varm',div=2);im=im.crop(im.getbbox())
canvas=Image.new('RGBA',(128,128));canvas.alpha_composite(im,((128-im.width)//2,(128-im.height)//2))
canvas.save(ROOT/'client/public/art/goods/smuglersprit.png');canvas.save(BASE/'smuglersprit.png')
for size in [64,40]:canvas.resize((size,size),Image.Resampling.NEAREST).save(BASE/f'smuglersprit-{size}.png')
sheet=Image.new('RGB',(680,340),'#626879');d=ImageDraw.Draw(sheet)
for i,name in enumerate(['smuglersigaretter','hjemmebrent','hostesaft','smuglersprit']):
 src=Image.open(ROOT/f'client/public/art/goods/{name}.png').convert('RGBA');src.thumbnail((128,128),Image.Resampling.NEAREST)
 tile=Image.new('RGBA',(128,128));tile.alpha_composite(src,((128-src.width)//2,(128-src.height)//2));x=8+i*170
 d.text((x,8),name,fill='white');sheet.paste(tile,(x,35),tile)
 small=tile.resize((40,40),Image.Resampling.NEAREST);sheet.paste(small,(x+12,220),small)
d.text((8,185),'40 px - liten bordvisning',fill='white');sheet.save(BASE/'kontroll/sammenligning.png')
assert canvas.mode=='RGBA' and canvas.size==(128,128) and canvas.getpixel((0,0))[3]==0
(BASE/'leveranse.json').write_text(json.dumps({'id':'smuglersprit','file':'client/public/art/goods/smuglersprit.png','size':[128,128],'gameSize':[1,2],'bounds':canvas.getbbox(),'proofSizes':[64,40],'runtimeBindingsChanged':False,'mode':'Built-in image_gen','prompt':'prompt.txt'},ensure_ascii=False,indent=2),encoding='utf-8')
print('Smuglersprit:128x128 RGBA, kontrollert mot eksisterende flasker ogi40px.')
