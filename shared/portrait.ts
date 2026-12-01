// Portretter av de faste figurene (shared/characters.ts): DiceBear «Micah» med låste valg, pluss eget tilbehør
// tegnet som SVG oppå (hodeplagg, skjerf og smykker). Brukes av klienten og av tools/karakterer.ts.
// Figurer: DiceBear «Micah» – design av Micah Lanier, CC BY 4.0.
//
// Koordinatene er Micah sitt lerret (360 × 360): hodet går omtrent fra y 45 til 250 med midten rundt x 182,
// halsen og kragen ligger på y 250–300 og skuldrene under.
import { createAvatar } from '@dicebear/core';
import { micah } from '@dicebear/collection';
import type { Accessory, AccessoryId, Character } from './characters.ts';

const LINE = 'stroke="#000" stroke-width="5" stroke-linejoin="round"';

/** Mørkere utgave av en farge (bånd, skygger). */
function shade(hex: string, k = 0.75): string {
  const n = parseInt(hex, 16);
  const c = (s: number) => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, '0');
  return `${c(16)}${c(8)}${c(0)}`;
}

/** Perler langs en bue fra (x0,y0) via (cx,cy) til (x1,y1). */
function pearls(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, n: number): string {
  let out = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#f6f1e7" stroke="#000" stroke-width="3"/>`;
  }
  return out;
}

/** Tilbehøret som SVG. `head` = sitter på hodet (lerretet må utvides oppover). */
export const ACCESSORIES: Record<AccessoryId, { name: string; head: boolean; svg: (a: Accessory) => string }> = {
  nisselue: {
    name: 'Nisselue',
    head: true,
    svg: () => `<g transform="translate(0,-30) rotate(-5 190 100)">
  <path d="M82 98 C 92 50, 140 14, 200 12 C 262 10, 316 40, 336 100 L 306 104 C 296 78, 276 62, 258 58 L 292 94 Z" fill="#c8102e" ${LINE}/>
  <path d="M70 94 C 140 74, 228 72, 300 90 L 298 118 C 228 102, 140 104, 74 124 Z" fill="#fff" ${LINE}/>
  <circle cx="330" cy="112" r="20" fill="#fff" ${LINE}/></g>`,
  },
  strikkelue: {
    name: 'Strikkelue med dusk',
    head: true,
    svg: ({ color = 'b3262d', color2 = 'ffffff' }) => `<g>
  <circle cx="186" cy="8" r="24" fill="#${color2}" ${LINE}/>
  <path d="M90 112 C 88 52, 138 22, 186 22 C 234 22, 282 52, 280 112 Z" fill="#${color}" ${LINE}/>
  <path d="M120 40 C 150 30, 222 30, 252 40 M106 66 C 150 54, 222 54, 266 66" fill="none" stroke="#${shade(color)}" stroke-width="5"/>
  <path d="M82 104 Q 185 84 288 104 L 288 134 Q 185 114 82 134 Z" fill="#${shade(color, 0.85)}" ${LINE}/>
  ${[100, 124, 148, 172, 196, 220, 244, 268].map((x) => `<line x1="${x}" y1="${x < 185 ? 104 - (x - 82) / 10 : 96 + (x - 185) / 13}" x2="${x}" y2="${x < 185 ? 132 - (x - 82) / 10 : 124 + (x - 185) / 13}" stroke="#${shade(color, 0.6)}" stroke-width="4"/>`).join('')}
</g>`,
  },
  hatt: {
    name: 'Hatt med bånd',
    head: true,
    svg: ({ color = '2b2b2b', color2 = '7a1f1f' }) => `<g transform="rotate(-4 185 90)">
  <ellipse cx="185" cy="102" rx="130" ry="22" fill="#${color}" ${LINE}/>
  <path d="M116 100 L 124 40 C 150 22, 220 22, 246 40 L 254 100 Z" fill="#${color}" ${LINE}/>
  <path d="M160 34 Q 185 50 210 34" fill="none" stroke="#${shade(color, 0.6)}" stroke-width="5"/>
  <path d="M119 78 L 251 78 L 253 98 L 117 98 Z" fill="#${color2}" ${LINE}/>
</g>`,
  },
  sixpence: {
    name: 'Sixpence',
    head: true,
    svg: ({ color = '6b4224', color2 = '4a3220' }) => `<g transform="rotate(-4 185 90)">
  <path d="M90 112 C 88 64, 146 34, 200 36 C 256 38, 290 70, 284 106 Z" fill="#${color}" ${LINE}/>
  <path d="M120 70 C 160 54, 230 54, 270 76" fill="none" stroke="#${shade(color, 0.6)}" stroke-width="4" stroke-dasharray="10 8"/>
  <path d="M120 106 Q 210 88 300 108 Q 250 130 130 122 Z" fill="#${color2}" ${LINE}/>
</g>`,
  },
  caps: {
    name: 'Caps',
    head: true,
    svg: ({ color = '1f3a5f', color2 = 'ffffff' }) => `<g transform="rotate(-4 185 90)">
  <path d="M94 110 C 92 58, 140 30, 186 30 C 232 30, 280 58, 278 110 Z" fill="#${color}" ${LINE}/>
  <path d="M186 30 L 186 108 M138 40 C 130 70, 128 90, 130 110 M234 40 C 242 70, 244 90, 242 110" fill="none" stroke="#${shade(color, 0.6)}" stroke-width="4"/>
  <circle cx="186" cy="30" r="8" fill="#${color2}" ${LINE}/>
  <path d="M104 106 Q 185 92 268 106 Q 312 118 286 132 Q 185 118 100 130 Z" fill="#${shade(color, 0.8)}" ${LINE}/>
  <path d="M164 56 L 208 56 L 208 84 L 164 84 Z" fill="#${color2}" stroke="#000" stroke-width="3"/>
</g>`,
  },
  politilue: {
    name: 'Politilue med tyttebærmerke',
    head: true,
    svg: ({ color = '1f2f4f', color2 = 'c8102e' }) => `<g transform="rotate(-4 185 90)">
  <path d="M100 102 L 78 46 Q 185 16 294 46 L 272 102 Z" fill="#${color}" ${LINE}/>
  <path d="M98 88 L 274 88 L 272 108 L 100 108 Z" fill="#111" ${LINE}/>
  <path d="M98 94 L 274 94" stroke="#c9a227" stroke-width="4"/>
  <path d="M106 108 Q 185 132 266 108 L 262 124 Q 185 150 110 124 Z" fill="#111" ${LINE}/>
  <circle cx="186" cy="58" r="20" fill="#c9a227" stroke="#000" stroke-width="4"/>
  <ellipse cx="176" cy="47" rx="9" ry="4" fill="#2f6b4f" transform="rotate(-30 176 47)"/>
  <ellipse cx="196" cy="47" rx="9" ry="4" fill="#2f6b4f" transform="rotate(30 196 47)"/>
  <circle cx="179" cy="60" r="7" fill="#${color2}" stroke="#000" stroke-width="2"/>
  <circle cx="193" cy="60" r="7" fill="#${color2}" stroke="#000" stroke-width="2"/>
  <circle cx="186" cy="70" r="7" fill="#${color2}" stroke="#000" stroke-width="2"/>
</g>`,
  },
  kokkelue: {
    name: 'Kokkelue',
    head: true,
    svg: () => `<g transform="rotate(-4 185 90)">
  <path d="M116 112 L 110 66 C 74 52, 92 4, 136 18 C 146 -14, 228 -14, 236 18 C 280 4, 298 52, 262 66 L 256 112 Z" fill="#fff" ${LINE}/>
  <path d="M150 30 C 156 50, 156 70, 152 96 M222 30 C 216 50, 216 70, 220 96" fill="none" stroke="#d8d8d8" stroke-width="5"/>
  <path d="M112 90 L 260 90 L 258 114 L 114 114 Z" fill="#f0f0f0" ${LINE}/>
</g>`,
  },
  oreklokker: {
    name: 'Øreklokker',
    head: true,
    svg: ({ color = 'e85d9a', color2 = 'ffffff' }) => `<g>
  <path d="M106 168 C 96 40, 272 34, 264 162" fill="none" stroke="#000" stroke-width="18" stroke-linecap="round"/>
  <path d="M106 168 C 96 40, 272 34, 264 162" fill="none" stroke="#${shade(color, 0.8)}" stroke-width="10" stroke-linecap="round"/>
  <circle cx="104" cy="178" r="28" fill="#${color2}" ${LINE}/>
  <circle cx="104" cy="178" r="16" fill="#${color}" stroke="none"/>
  <circle cx="266" cy="172" r="24" fill="#${color2}" ${LINE}/>
  <circle cx="266" cy="172" r="13" fill="#${color}" stroke="none"/>
</g>`,
  },
  skjerf: {
    name: 'Skjerf',
    head: false,
    svg: ({ color = '2f6b4f', color2 = 'e8dcc8' }) => `<g>
  <path d="M206 296 L 236 296 L 246 360 L 214 360 Z" fill="#${color}" ${LINE}/>
  <path d="M209 318 L 240 318 M212 338 L 243 338" stroke="#${color2}" stroke-width="7"/>
  <path d="M116 258 Q 185 296 262 256 L 266 294 Q 185 334 112 294 Z" fill="#${color}" ${LINE}/>
  <path d="M120 272 Q 185 308 262 270" fill="none" stroke="#${color2}" stroke-width="7"/>
</g>`,
  },
  perlekjede: {
    name: 'Perlekjede',
    head: false,
    svg: () => pearls(136, 298, 186, 352, 238, 296, 12),
  },
  slips: {
    name: 'Slips',
    head: false,
    svg: ({ color = '7a1f1f' }) => `<g>
  <path d="M176 296 L 198 296 L 194 314 L 180 314 Z" fill="#${shade(color, 0.8)}" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <path d="M180 314 L 194 314 L 206 350 L 187 368 L 168 350 Z" fill="#${color}" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
</g>`,
  },
  // Brudeparet: slør med blomsterkrans, sløyfe, blomst på jakka og brudebukett.
  brudeslor: {
    name: 'Brudeslør med blomsterkrans',
    head: true,
    svg: ({ color = 'f6f1e7', color2 = 'e8a0b4' }) => {
      const flowers = [0, 1, 2, 3, 4, 5, 6]
        .map((i) => {
          const t = i / 6;
          const x = (1 - t) ** 2 * 96 + 2 * (1 - t) * t * 184 + t ** 2 * 272;
          const y = (1 - t) ** 2 * 96 + 2 * (1 - t) * t * 34 + t ** 2 * 96;
          const c = i % 2 ? color2 : color;
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="#${c}" stroke="#000" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#c9a227"/>`;
        })
        .join('');
      return `<g>
  <path d="M92 100 C 60 170, 52 250, 40 340 L 110 352 C 104 270, 100 190, 112 112 Z" fill="#${color}" fill-opacity="0.72" ${LINE}/>
  <path d="M276 100 C 308 170, 318 250, 330 340 L 260 352 C 266 270, 270 190, 258 112 Z" fill="#${color}" fill-opacity="0.72" ${LINE}/>
  <path d="M70 200 C 76 250, 70 300, 64 336 M298 200 C 294 250, 300 300, 306 336" fill="none" stroke="#${shade(color, 0.82)}" stroke-width="4"/>
  <path d="M92 104 Q 184 40 276 104" fill="none" stroke="#3f7a4f" stroke-width="10" stroke-linecap="round"/>
  ${[118, 160, 208, 250].map((x) => `<ellipse cx="${x}" cy="${x < 184 ? 80 - (x - 96) / 3 : 52 + (x - 184) / 3}" rx="11" ry="5" fill="#4f8f5f" stroke="#000" stroke-width="2" transform="rotate(${x < 184 ? -30 : 30} ${x} ${x < 184 ? 80 - (x - 96) / 3 : 52 + (x - 184) / 3})"/>`).join('')}
  ${flowers}
</g>`;
    },
  },
  sloyfe: {
    name: 'Sløyfe',
    head: false,
    svg: ({ color = '1a1a1a' }) => `<g>
  <path d="M187 304 L 150 286 L 146 324 Z" fill="#${color}" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <path d="M187 304 L 224 286 L 228 324 Z" fill="#${color}" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <path d="M158 296 L 160 314 M216 296 L 214 314" stroke="#${shade(color === '1a1a1a' ? '555555' : color, 0.9)}" stroke-width="3"/>
  <rect x="176" y="294" width="22" height="20" rx="5" fill="#${shade(color === '1a1a1a' ? '333333' : color, 0.85)}" stroke="#000" stroke-width="4"/>
</g>`,
  },
  butonniere: {
    name: 'Blomst på jakkeslaget',
    head: false,
    svg: ({ color = 'f6f1e7', color2 = '3f7a4f' }) => `<g transform="rotate(-12 122 330)">
  <path d="M122 334 L 110 360 M122 334 L 136 358" stroke="#${color2}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="108" cy="340" rx="13" ry="6" fill="#${color2}" stroke="#000" stroke-width="3" transform="rotate(-35 108 340)"/>
  <ellipse cx="136" cy="342" rx="13" ry="6" fill="#${color2}" stroke="#000" stroke-width="3" transform="rotate(35 136 342)"/>
  <circle cx="122" cy="322" r="17" fill="#${color}" stroke="#000" stroke-width="4"/>
  <path d="M114 318 Q 122 308 130 318 Q 122 330 114 318" fill="none" stroke="#${shade(color, 0.75)}" stroke-width="3"/>
  <circle cx="122" cy="320" r="4" fill="#${shade(color, 0.7)}"/>
</g>`,
  },
  brudebukett: {
    name: 'Brudebukett',
    head: false,
    svg: ({ color = 'f6f1e7', color2 = 'e8a0b4' }) => {
      const blooms: [number, number, string][] = [
        [102, 318, color], [134, 308, color2], [164, 322, color], [118, 342, color2], [150, 346, color], [86, 344, color],
      ];
      return `<g>
  ${[[78, 330, -40], [176, 334, 40], [96, 360, -70], [160, 362, 70]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="8" fill="#4f8f5f" stroke="#000" stroke-width="3" transform="rotate(${r} ${x} ${y})"/>`).join('')}
  ${blooms.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="18" fill="#${c}" stroke="#000" stroke-width="4"/><path d="M${x - 8} ${y - 2} Q ${x} ${y - 12} ${x + 8} ${y - 2}" fill="none" stroke="#${shade(c, 0.75)}" stroke-width="3"/>`).join('')}
  <path d="M100 364 Q 126 376 152 364" fill="none" stroke="#c9a227" stroke-width="7" stroke-linecap="round"/>
</g>`;
    },
  },
  // Lucia-toget: styrerens refleksvest og luciakrona med lys på barnet.
  refleksvest: {
    name: 'Refleksvest',
    head: false,
    svg: ({ color = 'e6e14a', color2 = 'd8dde3' }) => `<g>
  <path d="M84 312 Q 112 290 150 288 L 166 360 L 70 360 Z" fill="#${color}" ${LINE}/>
  <path d="M288 312 Q 260 290 222 288 L 206 360 L 302 360 Z" fill="#${color}" ${LINE}/>
  <path d="M78 334 L 160 330 L 162 344 L 76 348 Z M294 334 L 212 330 L 210 344 L 296 348 Z" fill="#${color2}" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84 337 L 158 334 M288 337 L 214 334" stroke="#ffffff" stroke-width="3"/>
  <rect x="226" y="304" width="38" height="18" rx="3" fill="#ffffff" stroke="#000" stroke-width="3" transform="rotate(-8 245 313)"/>
  <path d="M232 312 L 258 309" stroke="#${shade(color, 0.6)}" stroke-width="3" transform="rotate(-8 245 313)"/>
</g>`,
  },
  harknute: {
    name: 'Hårknute',
    head: true,
    svg: ({ color = 'e8e8e8' }) => `<g>
  <ellipse cx="190" cy="40" rx="44" ry="36" fill="#${color}" ${LINE}/>
  <path d="M160 34 C 176 20, 204 20, 220 34 M164 52 C 180 40, 202 40, 216 52" fill="none" stroke="#${shade(color, 0.78)}" stroke-width="4"/>
  <path d="M206 14 L 236 -8 M214 20 L 246 4" stroke="#6b4224" stroke-width="5" stroke-linecap="round"/>
  <circle cx="238" cy="-10" r="5" fill="#c9a227" stroke="#000" stroke-width="2"/>
</g>`,
  },
  heklesjal: {
    name: 'Heklet sjal',
    head: false,
    svg: ({ color = 'b3262d', color2 = 'f6f1e7' }) => {
      const holes = [96, 126, 156, 186, 216, 246, 276]
        .map((x, i) => `<circle cx="${x}" cy="${300 + Math.abs(186 - x) / 6 + (i % 2) * 8}" r="7" fill="#${color2}" stroke="#000" stroke-width="2"/>`)
        .join('');
      return `<g>
  <path d="M70 290 Q 186 250 302 290 L 312 360 L 60 360 Z" fill="#${color}" ${LINE}/>
  <path d="M120 300 L 186 360 L 252 300" fill="none" stroke="#${shade(color, 0.7)}" stroke-width="5"/>
  ${holes}
  <path d="M84 330 Q 186 300 288 330" fill="none" stroke="#${color2}" stroke-width="4" stroke-dasharray="8 7"/>
  <circle cx="186" cy="318" r="10" fill="#c9a227" stroke="#000" stroke-width="3"/>
</g>`;
    },
  },
  // Statistisk Lokal Byrå: adgangskort i snor og skriveplate med skjema.
  adgangskort: {
    name: 'Adgangskort i snor',
    head: false,
    svg: ({ color = '2b5d8a', color2 = 'f6f1e7' }) => `<g>
  <path d="M146 286 L 176 336 M228 286 L 198 336" stroke="#${color}" stroke-width="7" stroke-linecap="round"/>
  <rect x="181" y="330" width="12" height="10" rx="2" fill="#9aa3ad" stroke="#000" stroke-width="2.5"/>
  <rect x="164" y="338" width="46" height="32" rx="4" fill="#${color2}" stroke="#000" stroke-width="3.5"/>
  <rect x="169" y="343" width="14" height="16" rx="2" fill="#${color}" stroke="#000" stroke-width="2"/>
  <path d="M188 346 L 204 346 M188 353 L 200 353" stroke="#${shade(color, 0.8)}" stroke-width="3" stroke-linecap="round"/>
</g>`,
  },
  skriveplate: {
    name: 'Skriveplate med skjema',
    head: false,
    svg: ({ color = 'a87a4a', color2 = 'fbf6e9' }) => `<g transform="rotate(-10 262 330)">
  <rect x="226" y="290" width="74" height="96" rx="6" fill="#${color}" ${LINE}/>
  <rect x="234" y="304" width="58" height="76" rx="2" fill="#${color2}" stroke="#000" stroke-width="3"/>
  <rect x="248" y="282" width="30" height="16" rx="4" fill="#9aa3ad" stroke="#000" stroke-width="3.5"/>
  ${[318, 332, 346, 360].map((y) => `<rect x="240" y="${y - 5}" width="8" height="8" fill="#fff" stroke="#000" stroke-width="2"/><path d="M252 ${y} L 284 ${y}" stroke="#7b8794" stroke-width="3" stroke-linecap="round"/>`).join('')}
  <path d="M241 316 L 244 320 L 249 312 M241 330 L 244 334 L 249 326" fill="none" stroke="#c8102e" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M300 300 L 312 270" stroke="#c8102e" stroke-width="6" stroke-linecap="round"/>
</g>`,
  },
  formannskjede: {
    name: 'Formannskjede',
    head: false,
    svg: ({ color = 'c9a227' }) => {
      let links = '';
      for (let i = 0; i < 11; i++) {
        const t = i / 10;
        const x = (1 - t) ** 2 * 128 + 2 * (1 - t) * t * 186 + t ** 2 * 246;
        const y = (1 - t) ** 2 * 292 + 2 * (1 - t) * t * 340 + t ** 2 * 292;
        links += `<rect x="${(x - 7).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="14" height="10" rx="3" fill="#${color}" stroke="#000" stroke-width="3" transform="rotate(${((t - 0.5) * 70).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }
      return `<g>
  ${links}
  <circle cx="186" cy="342" r="22" fill="#${color}" stroke="#000" stroke-width="4"/>
  <circle cx="186" cy="342" r="15" fill="#${shade(color, 0.8)}" stroke="#000" stroke-width="2"/>
  ${[0, 1, 2, 3].map((k) => `<rect x="${178 + k}" y="${350 - k * 5}" width="${16 - 2 * k}" height="4" rx="2" fill="#f6f1e7" stroke="#000" stroke-width="1.5"/>`).join('')}
  <path d="M178 334 L 194 334" stroke="#c8102e" stroke-width="3"/>
</g>`;
    },
  },
  lysekrone: {
    name: 'Luciakrone med lys',
    head: true,
    svg: () => {
      const candles = [112, 148, 184, 220, 256]
        .map((x) => {
          const y = 84 - (x === 184 ? 10 : x === 148 || x === 220 ? 6 : 0);
          return `<rect x="${x - 8}" y="${y - 44}" width="16" height="44" rx="3" fill="#fbf6e9" stroke="#000" stroke-width="4"/>
  <path d="M${x} ${y - 70} C ${x + 10} ${y - 58}, ${x + 8} ${y - 48}, ${x} ${y - 46} C ${x - 8} ${y - 48}, ${x - 10} ${y - 58}, ${x} ${y - 70} Z" fill="#f6c343" stroke="#000" stroke-width="3"/>
  <path d="M${x} ${y - 62} C ${x + 4} ${y - 56}, ${x + 3} ${y - 51}, ${x} ${y - 50} C ${x - 3} ${y - 51}, ${x - 4} ${y - 56}, ${x} ${y - 62} Z" fill="#fff4c2"/>`;
        })
        .join('');
      return `<g>
  ${candles}
  <path d="M96 96 Q 184 64 272 96" fill="none" stroke="#2f6b3f" stroke-width="20" stroke-linecap="round"/>
  ${[104, 132, 160, 196, 224, 252].map((x, i) => `<ellipse cx="${x}" cy="${x < 184 ? 92 - (x - 96) / 4 : 74 + (x - 184) / 4}" rx="12" ry="6" fill="#4f8f5f" stroke="#000" stroke-width="2.5" transform="rotate(${i % 2 ? 25 : -25} ${x} ${x < 184 ? 92 - (x - 96) / 4 : 74 + (x - 184) / 4})"/>`).join('')}
  ${[120, 176, 236].map((x) => `<circle cx="${x}" cy="${x < 184 ? 90 - (x - 96) / 4 : 76 + (x - 184) / 4}" r="6" fill="#c8102e" stroke="#000" stroke-width="2.5"/>`).join('')}
</g>`;
    },
  },
};

/** Ansiktsuttrykk som kan settes over de faste valgene (f.eks. sur eller glad i kundevinduet). */
export interface FaceOverride {
  mouth?: string;
  eyes?: string;
  eyebrows?: string;
}

/** Portrettet som SVG-tekst: låst figur pluss tilbehør. Hodeplagg utvider lerretet oppover. */
export function characterSvg(c: Character, face: FaceOverride = {}): string {
  const opts: Record<string, unknown> = { ...c.micah };
  if (face.mouth) opts.mouth = [face.mouth];
  if (face.eyes) opts.eyes = [face.eyes];
  if (face.eyebrows) opts.eyebrows = [face.eyebrows];
  const main = personSvg(opts, c.accessories);
  if (!c.partner) return main;
  // To i samme portrett (brudeparet): partneren bak til venstre, hovedfiguren foran til høyre, begge litt mindre.
  // Samme kvadratiske lerret som ellers, så portrettet passer der de andre portrettene står.
  const nest = (svg: string, x: number, y: number, size: number) =>
    svg.replace(/^<svg[^>]*>/, `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="-25 -50 410 410" overflow="visible">`);
  const other = personSvg({ ...c.partner.micah }, c.partner.accessories, true);
  const wrap = (inner: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -50 410 410" fill="none" width="256" height="256">${inner}</svg>`;
  // Et barn (scale < 1): mindre og foran til venstre, med den voksne bak til høyre.
  const k = c.partner.scale ?? 1;
  if (k < 1) return wrap(`${nest(main, 40, -45, 380)}${nest(other, -50, 360 - 330 * k, 330 * k)}`);
  return wrap(`${nest(other, -82, -40, 370)}${nest(main, 55, -15, 375)}`);
}

/** Én person: DiceBear-figuren pluss tilbehøret. `wide` = alltid utvidet lerret (for å settes sammen med en til). */
function personSvg(opts: Record<string, unknown>, accessories: Accessory[], wide = false): string {
  let svg = createAvatar(micah, opts as never).toString();
  const extra = accessories.map((a) => ACCESSORIES[a.id].svg(a)).join('');
  if (wide || accessories.some((a) => ACCESSORIES[a.id].head))
    svg = svg.replace('viewBox="0 0 360 360"', 'viewBox="-25 -50 410 410"'); // samme utvidelse som nisselua hadde
  return svg.replace(/<\/svg>\s*$/, `${extra}</svg>`);
}

const cache = new Map<string, string>();

/** Portrettet som data-URL (mellomlagret per figur og ansiktsuttrykk). */
export function characterUrl(c: Character, face: FaceOverride = {}): string {
  const key = `${c.id}|${face.mouth ?? ''}|${face.eyes ?? ''}|${face.eyebrows ?? ''}`;
  let url = cache.get(key);
  if (!url) {
    url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(characterSvg(c, face))}`;
    cache.set(key, url);
  }
  return url;
}
