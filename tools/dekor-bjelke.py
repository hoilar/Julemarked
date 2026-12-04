"""Eksporter bjelkepynt ved 2× og lag kontrollark. Bruk --lever for spillfilene."""

import argparse
import json
from pathlib import Path
from shutil import copy2

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFont

from pixelify import pixelify


ROOT = Path(__file__).resolve().parent.parent
GFX = ROOT / 'GFX_assets/planlagte'
ART = ROOT / 'client/public/art'
OUT = GFX / 'bodfront/bjelke-2x'
ITEM_ORIGINALS = GFX / 'bodfront/ny-itemstil/originaler'
STORY_ORIGINALS = GFX / 'historiepynt/originaler'
STAR = 'd09-adventsstjerne'
GLOW = 'd09b-adventsstjerne-lys'
DECOR = {
    'd03-julekuler': (60, 120, 'Julekuler i snor'),
    'd04-pepperkakehjerter': (50, 110, 'Pepperkakehjerter'),
    'd05-halmstjerne-1': (50, 100, 'Liten halmstjerne'),
    'd05-halmstjerne-2': (50, 100, 'Mønstret halmstjerne'),
    'd06-trehjerte': (50, 100, 'Hjerte i tre'),
    'd07-misteltein': (70, 90, 'Misteltein'),
    'd08-bjeller': (40, 90, 'Små bjeller'),
    STAR: (80, 120, 'Adventsstjerne'),
    'h01-kvist-engel': (60, 110, 'Fru Kvists engel'),
    'h04-berg-hjerte': (60, 110, 'Ungenes pepperkakehjerte'),
}
# Bjelkeplassene er oppgitt i bodpiksler, som i shared/decor.ts.
BEAM = ((480, 232), (640, 232), (830, 265), (1020, 232), (1180, 232))


def bounds(image):
    return image.getchannel('A').point(lambda a: 255 if a >= 128 else 0).getbbox()


def hanger(image):
    left, _, right, _ = bounds(image.crop((0, 0, image.width, 1)))
    return (left + right) / 2


def prepare(image, size):
    source = image.crop(bounds(image))
    attachment = hanger(source)
    width, height = size
    side = width / 2 - 3
    scale = min(side / attachment, side / (source.width - attachment), (height - 4) / source.height)
    scaled = source.resize((round(source.width * scale), round(source.height * scale)), Image.Resampling.LANCZOS)
    # Eksporter direkte til 2×-pikslene med samme palett som resten av pynten.
    art = pixelify(scaled, 'varm', div=1)
    art = art.crop(bounds(art))
    left = round(width / 2 - hanger(art))
    assert 0 <= left and left + art.width <= width and art.height <= height
    canvas = Image.new('RGBA', size)
    canvas.alpha_composite(art, (left, 0))
    assert abs(hanger(canvas) - width / 2) <= 0.5
    ratio = source.width / source.height
    assert abs(art.width - art.height * ratio) <= 2
    return canvas, source.size


def star_light(star):
    x0, y0, x1, y1 = bounds(star)
    # Lyset kommer fra knutepunktet til papirstjernens spisser.
    cx = x0 + (x1 - x0) * 0.5
    cy = y0 + (y1 - y0) * 0.65
    radius = (x1 - x0) * 0.22
    y, x = np.ogrid[:star.height, :star.width]
    alpha = 90 * np.exp(-((x - cx)**2 + (y - cy)**2) / (2 * radius**2))
    glow = Image.new('RGBA', star.size, (255, 201, 89, 0))
    glow.putalpha(Image.fromarray(np.round(alpha).astype('uint8')))
    return glow, (round(cx), round(cy))


def font(size):
    try:
        return ImageFont.truetype('segoeuib.ttf', size)
    except OSError:
        return ImageFont.load_default(size=size)


def scene_sheet(art):
    front = Image.open(ART / 'bod/hovedgate-front.png').convert('RGBA')
    sheet = Image.new('RGB', (1420, 1410), '#222b37')
    draw = ImageDraw.Draw(sheet)
    draw.text((24, 16), 'Bjelkepynt på Hovedgata', font=font(30), fill='white')
    y = 70
    for percentage in (100, 150):
        for group in range(2):
            factor = percentage / 100
            size = tuple(round(v * factor) for v in front.size)
            scene = Image.new('RGBA', size, '#536171')
            scene.alpha_composite(front.resize(size, Image.Resampling.LANCZOS))
            for (name, (w, h, _)), (anchor_x, anchor_y) in zip(list(DECOR.items())[group*5:group*5+5], BEAM):
                shown = art[name].resize((round(w * factor), round(h * factor)), Image.Resampling.NEAREST)
                scene.alpha_composite(shown, (round((anchor_x-w/2) * factor), round(anchor_y * factor)))
            scene.save(OUT / f'hovedgate-{percentage}-{group+1}.png', optimize=True)
            # Utsnittet beholder 1:1-piksler fra hver ferdige scene.
            crop = scene.crop(tuple(round(v * factor) for v in (370, 178, 1270, 410)))
            draw.text((24, y), f'{percentage} %  ·  gruppe {group+1}', font=font(19), fill='white')
            sheet.paste(crop.convert('RGB'), (24, y + 28))
            y += 44 + crop.height
    return sheet


def shop_sheet(art, glow):
    sheet = Image.new('RGB', (870, 624), '#222b37')
    draw = ImageDraw.Draw(sheet)
    draw.text((26, 15), 'Dekoringen og adventsstjernens lyslag', font=font(29), fill='white')
    wreath = Image.open(ART / 'bodfront/d10-grankrans.png').convert('RGBA')
    cards = [(name, label, art[name]) for name, (_, _, label) in DECOR.items()]
    cards.insert(3, ('d10-grankrans', 'Grankrans · referanse', wreath))
    for i, (_, label, picture) in enumerate(cards):
        x, y = 25 + (i % 5) * 166, 67 + (i // 5) * 171
        draw.rounded_rectangle((x, y, x+153, y+157), 8, fill='#fff7e6')
        # Dekoringen har et kvadratisk bildefelt. Bildet bruker 82 % og object-fit: contain.
        scale = min(108 / picture.width, 108 / picture.height)
        sample = picture.resize(tuple(round(v * scale) for v in picture.size), Image.Resampling.NEAREST)
        sheet.paste(sample, (x+(153-sample.width)//2, y+70-sample.height//2), sample)
        if label == 'Ungenes pepperkakehjerte':
            label = 'Ungenes\npepperkakehjerte'
        draw.multiline_text((x+76, y+133), label, font=font(12), fill='#3d2c23', anchor='mm', align='center', spacing=2)

    star = art[STAR]
    day = Image.new('RGBA', star.size, '#536171')
    day.alpha_composite(star)
    night = Image.new('RGBA', star.size, '#303940')
    night.alpha_composite(star)
    lit = Image.composite(ImageChops.screen(night.convert('RGB'), glow.convert('RGB')), night.convert('RGB'), glow.getchannel('A'))
    for i, (image, label) in enumerate(((day, 'Adventsstjerne'), (lit, 'Lyslaget tent'))):
        x = 360+i*200
        sheet.paste(image.resize((100, 150), Image.Resampling.NEAREST).convert('RGB'), (x, 442))
        draw.text((x+50, 427), label, font=font(16), fill='white', anchor='mm')
    sheet.save(OUT / 'dekoringen-og-lys.png', optimize=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--lever', action='store_true', help='Kopier godkjente eksportfiler til spillmappa.')
    args = parser.parse_args()
    exports = OUT / 'ferdige'
    exports.mkdir(parents=True, exist_ok=True)
    items = {}
    report = {}
    for name, (w, h, _) in DECOR.items():
        source = (STORY_ORIGINALS if name.startswith('h') else ITEM_ORIGINALS) / f'{name}.png'
        with Image.open(source) as im:
            art, source_size = prepare(im.convert('RGBA'), (w*2, h*2))
        items[name] = art
        report[name] = {'source': source.relative_to(ROOT).as_posix(), 'source_art_size': source_size,
                        'size': art.size, 'bounds': bounds(art), 'anchor_x': hanger(art)}

    glow, center = star_light(items[STAR])
    report[GLOW] = {'size': glow.size, 'light_center': center, 'base': STAR}
    for name, image in {**items, GLOW: glow}.items():
        image.save(exports / f'{name}.png', optimize=True)
    (OUT / 'kontroll.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    scene_sheet(items).save(OUT / 'kontrollark.png', optimize=True)
    shop_sheet(items, glow)
    if args.lever:
        for name in report:
            copy2(exports / f'{name}.png', ART / 'bodfront' / f'{name}.png')


if __name__ == '__main__':
    main()
