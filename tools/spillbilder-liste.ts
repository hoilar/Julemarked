// Skriver ut (JSON) hvert bilde som vises i rutenett/på bordet, med fotavtrykket (ruter) til tingen.
// Brukes av tools/spillbilder.py. Kjør: node tools/spillbilder-liste.ts
import { CHARGER, COUPON, FUSE, BLOWN_FUSE, ITEM_TYPES, PLASTIC_BOX, STRIP, TIMER, artScale } from '../shared/products.ts';

const out = new Map<string, { w: number; h: number }>();
const add = (src: string | undefined, w: number, h: number) => {
  if (!src || !src.endsWith('.png') || !src.startsWith('/art/')) return;
  const cur = out.get(src);
  // Samme bilde brukt av flere ting: ta det største fotavtrykket.
  if (!cur || w * h > cur.w * cur.h) out.set(src, { w, h });
};

for (const t of Object.values(ITEM_TYPES)) {
  const r = t as unknown as Record<string, unknown>;
  if (r.car) continue; // bilene vises stort ved boden, ikke i rutenett
  // Bildeskalaen (ART_SCALE) gjør bildet større enn ruta: lag kopien like mye større.
  const k = artScale(t.id);
  const w = t.size.w * k, h = t.size.h * k;
  for (const f of ['image', 'imageOn', 'imageBusy', 'imageOnPirate', 'imageOnPirateRight', 'imageOnPirates', 'imageOpen', 'imageOff']) {
    add(r[f] as string | undefined, w, h);
  }
  for (const src of (r.images as string[] | undefined) ?? []) add(src, w, h); // kjelen: på-trinnene
}
// Bilder som velges i koden i stedet for å stå på typen.
for (let n = 0; n <= 4; n++) add(`/art/elektro/ladestasjon-${n}.png`, CHARGER.size.w, CHARGER.size.h);
add('/art/elektro/sikring-inn.png', FUSE.size.w, FUSE.size.h);
add('/art/elektro/sikring-roket.png', BLOWN_FUSE.size.w, BLOWN_FUSE.size.h);
// Ekstra grenuttak med 1–4 støpsler, plastkasse med faner og kupongene per butikk.
for (let n = 1; n <= 4; n++) add(`/art/elektro/grenuttak-${n}.png`, STRIP.size.w, STRIP.size.h);
for (const n of ['venstre', 'hoyre', 'begge']) add(`/art/elektro/tidsur-${n}.png`, TIMER.size.w, TIMER.size.h);
for (const n of [2, 3]) add(`/art/plastboks-${n}-faner.png`, ITEM_TYPES[PLASTIC_BOX].size.w, ITEM_TYPES[PLASTIC_BOX].size.h);
for (const store of ['kiwi', 'rema', 'extra'])
  for (const kind of ['', '-gull', '-utgatt']) add(`/art/verktoy/kupong-${store}${kind}.png`, ITEM_TYPES[COUPON].size.w, ITEM_TYPES[COUPON].size.h);

console.log(JSON.stringify([...out].map(([src, s]) => ({ src, ...s }))));
