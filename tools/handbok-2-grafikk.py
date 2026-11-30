"""Klargjør tre nye håndbokikoner og oppdaterer den samlede oversikten."""
from pathlib import Path
import importlib.util
import json
import shutil
from PIL import Image, ImageDraw

ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'GFX_assets/planlagte/handbok-2'
MAIN=ROOT/'GFX_assets/planlagte/handbok'
JOBS=json.loads((BASE/'bestilling.json').read_text(encoding='utf-8'))['items']

def prepare():
 items=[]
 for j in JOBS:
  source=BASE/'originaler'/f'{j["id"]}.png';im=Image.open(source).convert('RGBA')
  bb=im.getchannel('A').point(lambda a:255 if a>=48 else 0).getbbox();assert bb
  im=im.crop(bb);im.putalpha(im.getchannel('A').point(lambda a:0 if a<24 else a));im.thumbnail((56,56),Image.Resampling.NEAREST)
  canvas=Image.new('RGBA',(64,64));canvas.alpha_composite(im,((64-im.width)//2,(64-im.height)//2))
  target=f'client/public/art/handbok/{j["id"]}.png';canvas.save(ROOT/target);canvas.save(BASE/f'{j["id"]}.png')
  canvas.resize((24,24),Image.Resampling.NEAREST).save(BASE/'kontroll'/f'{j["id"]}-24.png')
  assert canvas.size==(64,64) and canvas.getpixel((0,0))[3]==0
  item={**j,'file':target,'target':target,'size':[64,64],'anchor':'center','bounds':list(canvas.getbbox())};items.append(item)
  shutil.copy2(source,MAIN/'originaler'/source.name)
 return items

def register(items):
 for filename in ['bestilling.json','leveranse.json']:
  path=MAIN/filename;data=json.loads(path.read_text(encoding='utf-8'))
  for item in items:
   if not any(x['id']==item['id'] for x in data['items']):data['items'].append({**item,'motif':item['motif'],'original':f'GFX_assets/planlagte/handbok/originaler/{item["id"]}.png'})
  path.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
 spec=importlib.util.spec_from_file_location('handbok',ROOT/'tools/handbok-grafikk.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
 m.proof(json.loads((MAIN/'leveranse.json').read_text(encoding='utf-8'))['items'])

def proof():
 sheet=Image.new('RGB',(600,405),'#505769');d=ImageDraw.Draw(sheet)
 for i,name in enumerate(['funnet','meldinger','svartebors','innkjop','fyren','samlere']):
  x=12+(i%3)*200;y=15+(i//3)*200;d.text((x,y),name,fill='white')
  im=Image.open(ROOT/f'client/public/art/handbok/{name}.png').convert('RGBA');sheet.paste(im,(x,y+30),im)
  small=im.resize((24,24),Image.Resampling.NEAREST);sheet.paste(small,(x+110,y+50),small)
  d.text((x,y+110),'64 px          24 px',fill='white')
 d.text((12,380),'Nye ikoner overst, tidligere sideikoner nederst.',fill='white');sheet.save(BASE/'kontroll/oversikt.png')

if __name__=='__main__':
 items=prepare();register(items);proof()
 (BASE/'leveranse.json').write_text(json.dumps({'date':'2026-11-30','method':'Built-in image_gen; same preparation as previous handbook icons','runtimeCodeChanged':False,'items':items},ensure_ascii=False,indent=2),encoding='utf-8')
 print('Tre64px-ikoner klare, kontrollert i24px. Samlet håndbokoversikt oppdatert.')
