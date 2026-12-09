// Portretter av de ansatte i labben: samme DiceBear «Micah»-oppsett som kundene i spillet (client/customers.ts,
// svgFor), uten figurredigeringen. Humøret til den ansatte styrer ansiktet. I spillet brukes avatarFor direkte.
// Figurer: DiceBear «Micah» – design av Micah Lanier, CC BY 4.0.
import { createAvatar } from '@dicebear/core';
import { micah } from '@dicebear/collection';
import { styleOfSeed, type FaceStyle } from '../../shared/names.ts';

export type Face = 'glad' | 'noytral' | 'sur';

const FACE: Record<Face, { mouth: string[]; eyes: string[]; eyebrows: string[] }> = {
  glad: { mouth: ['laughing', 'smile'], eyes: ['smiling', 'smilingShadow'], eyebrows: ['up', 'eyelashesUp'] },
  noytral: { mouth: ['smirk', 'pucker'], eyes: ['eyes', 'round'], eyebrows: ['up', 'eyelashesUp'] },
  sur: { mouth: ['frown', 'sad', 'nervous'], eyes: ['eyes', 'eyesShadow'], eyebrows: ['down', 'eyelashesDown'] },
};
const HAIR = ['000000', '2c1b18', '77311d', 'ac6651', 'f4d150', 'd6d6d6'];
const SKIN = ['f9c9b6', 'ac6651', '77311d'];
const SHIRT = ['b3262d', '2f6b4f', '1f3a5f', '6b4224', '8a8a8a', 'e8dcc8', '5b2a6e'];
const STYLE: Record<FaceStyle, { hair: string[]; facialHair: number; earrings: number }> = {
  f: { hair: ['full', 'pixie', 'dannyPhantom', 'turban', 'fonze'], facialHair: 0, earrings: 45 },
  m: { hair: ['fonze', 'mrT', 'dougFunny', 'mrClean', 'dannyPhantom', 'turban'], facialHair: 35, earrings: 8 },
};

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
const pick = <T,>(arr: T[], seed: string, salt: string) => arr[hash(seed + salt) % arr.length];

export const faceFor = (mood: number): Face => (mood >= 65 ? 'glad' : mood < 35 ? 'sur' : 'noytral');

const cache = new Map<string, string>();

export function portraitSvg(seed: string, face: Face): string {
  const key = `${seed}|${face}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const st = styleOfSeed(seed);
  const f = FACE[face];
  const eyebrows = f.eyebrows.filter((b) => (st === 'f') === b.startsWith('eyelashes'));
  const eyes = st === 'm' ? f.eyes.filter((e) => !e.includes('Shadow')) : f.eyes;
  const skin = pick(SKIN, seed, 's');
  const hairColor = pick(HAIR.filter((c) => c !== skin), seed, 'hc');
  const svg = createAvatar(micah, {
    seed,
    size: 128,
    mouth: [pick(f.mouth, seed, 'm')],
    eyes: [pick(eyes, seed, 'e')],
    eyebrows: [pick(eyebrows, seed, 'b')],
    hairColor: [hairColor],
    facialHairColor: [hairColor],
    baseColor: [skin],
    shirtColor: SHIRT,
    hair: [pick(STYLE[st].hair, seed, 'h')],
    facialHairProbability: STYLE[st].facialHair,
    earringsProbability: STYLE[st].earrings,
  } as never).toString();
  cache.set(key, svg);
  return svg;
}
