/** Two hand-painted scenes for the story that plays before the gate opens.
 *  The cat pages reuse the field-note portraits, so the cats you meet in the
 *  story are the same cats you meet in the meadow. */
import { createCanvas, context, ellipse, linePx, px, rect, type Ctx } from '../core/canvas';
import { Bag } from '../core/rng';
import { CAT_BY_ID } from '../data/cats';
import type { StoryArt } from '../data/story';
import { catPortrait, catSprites } from './cats';
import { C } from './palette';
import { softShadow } from './shadow';

const SCENE_W = 224;
const SCENE_H = 140;

function sky(ctx: Ctx, bands: Array<[number, number, string]>): void {
  for (const [from, to, color] of bands) rect(ctx, 0, from, SCENE_W, to - from, color);
}

function stars(ctx: Ctx, bag: Bag, count: number, top = 0, bottom = 70): void {
  for (let i = 0; i < count; i++) {
    const x = bag.int(2, SCENE_W - 3);
    const y = bag.int(top, bottom);
    px(ctx, x, y, bag.chance(0.2) ? '#fff8e2' : '#d7e0ef');
    if (bag.chance(0.12)) {
      px(ctx, x - 1, y, '#9fb0cc');
      px(ctx, x + 1, y, '#9fb0cc');
      px(ctx, x, y - 1, '#9fb0cc');
      px(ctx, x, y + 1, '#9fb0cc');
    }
  }
}

function hills(ctx: Ctx, y: number, color: string, seed: number, amp = 9): void {
  const bag = new Bag(seed);
  for (let x = 0; x < SCENE_W; x++) {
    const h = Math.round(
      y + Math.sin(x * 0.035 + seed) * amp + Math.sin(x * 0.011 + seed * 2) * amp * 0.6 + bag.int(-1, 1),
    );
    rect(ctx, x, h, 1, SCENE_H - h, color);
  }
}

function pine(ctx: Ctx, x: number, base: number, height: number, color: string): void {
  rect(ctx, x - 1, base - 4, 2, 4, '#2c2119');
  for (let i = 0; i < height; i++) {
    const t = i / height;
    const half = Math.max(1, Math.round((1 - t) * height * 0.3));
    rect(ctx, x - half, base - 4 - i, half * 2 + 1, 1, color);
  }
}

function cottage(ctx: Ctx, x: number, base: number): void {
  // Warm windows are the first thing you see coming down the lane.
  const bodyW = 74;
  const bodyH = 40;
  const left = x;
  const top = base - bodyH;
  rect(ctx, left, top, bodyW, bodyH, '#8d6b4d');
  rect(ctx, left + 2, top + 2, bodyW - 4, bodyH - 2, '#d8c39a');
  rect(ctx, left + 2, top + 2, 3, bodyH - 2, '#e8d5ae');
  // plank shadow along the foot
  rect(ctx, left, base - 4, bodyW, 4, '#6d523a');
  rect(ctx, left + 3, base - 5, bodyW - 6, 1, '#a98a63');

  // Roof: red tiles, with a soft overhang.
  ellipse(ctx, x + bodyW / 2, top + 2, bodyW / 2 + 9, 20, '#5c2c22');
  for (let i = 0; i < 46; i++) {
    const t = i / 45;
    const half = Math.round((bodyW / 2 + 9) * Math.sqrt(Math.max(0, 1 - t * t)));
    rect(ctx, x + bodyW / 2 - half, top - 20 + i, half * 2, 1, i < 8 ? '#a9482f' : '#b0563d');
  }
  for (let i = 14; i < 46; i += 5) {
    const t = i / 45;
    const half = Math.round((bodyW / 2 + 9) * Math.sqrt(Math.max(0, 1 - t * t)));
    rect(ctx, x + bodyW / 2 - half + 2, top - 20 + i, Math.max(4, half * 2 - 4), 1, '#8a3f2e');
  }
  rect(ctx, x + bodyW / 2 - 2, top - 26, 4, 8, '#6d3024');

  // Chimney and a lazy curl of smoke.
  rect(ctx, x + bodyW - 24, top - 26, 9, 18, '#7c4a36');
  rect(ctx, x + bodyW - 24, top - 26, 9, 2, '#9b6350');
  const smoke = new Bag(7);
  for (let i = 0; i < 9; i++) {
    const sx = x + bodyW - 20 + smoke.int(-3, 4) + Math.round(i * 0.5);
    const sy = top - 30 - i * 4;
    ellipse(ctx, sx, sy, 2 + Math.floor(i / 4), 1 + Math.floor(i / 5), 'rgba(226,220,205,0.5)');
  }

  // Door, step, and two lit windows.
  rect(ctx, x + bodyW / 2 - 7, base - 20, 14, 20, '#5a3a24');
  rect(ctx, x + bodyW / 2 - 6, base - 19, 12, 19, '#7a4b2c');
  px(ctx, x + bodyW / 2 + 4, base - 10, C.gold);
  rect(ctx, x + bodyW / 2 - 11, base - 2, 22, 2, '#b09a76');

  const windowGlow = (wx: number, wy: number): void => {
    ellipse(ctx, wx + 7, wy + 7, 13, 11, 'rgba(248,205,120,0.13)');
    ellipse(ctx, wx + 7, wy + 7, 9, 8, 'rgba(248,205,120,0.16)');
    rect(ctx, wx, wy, 14, 13, '#6d4a2c');
    rect(ctx, wx + 1, wy + 1, 12, 11, '#f6cf7a');
    rect(ctx, wx + 1, wy + 1, 12, 3, '#ffe6a8');
    rect(ctx, wx + 7, wy + 1, 1, 11, '#8a5c33');
    rect(ctx, wx + 1, wy + 6, 12, 1, '#8a5c33');
  };
  windowGlow(x + 9, top + 9);
  windowGlow(x + bodyW - 24, top + 9);
}

function drawArrival(): HTMLCanvasElement {
  const canvas = createCanvas(SCENE_W, SCENE_H);
  const ctx = context(canvas);
  const bag = new Bag(1919);

  sky(ctx, [
    [0, 26, '#31415c'],
    [26, 46, '#4e5068'],
    [46, 62, '#826073'],
    [62, 76, '#b8796a'],
    [76, 88, '#dd9a6d'],
  ]);
  stars(ctx, bag, 26, 2, 48);
  ellipse(ctx, 188, 30, 10, 10, 'rgba(255,242,206,0.16)');
  ellipse(ctx, 188, 30, 7, 7, '#f7e7bd');
  rect(ctx, 185, 27, 3, 2, '#e6d3a4');
  rect(ctx, 190, 33, 2, 2, '#e6d3a4');

  hills(ctx, 78, '#3f4c55', 31, 7);
  hills(ctx, 88, '#38473f', 73, 6);
  pine(ctx, 88, 96, 22, '#2e4636');
  pine(ctx, 98, 97, 15, '#354f3c');
  pine(ctx, 202, 96, 19, '#2e4636');
  pine(ctx, 210, 98, 13, '#354f3c');

  // The lane, curving up from the bottom to the door.
  for (let y = 88; y < SCENE_H; y++) {
    const t = (y - 88) / (SCENE_H - 88);
    const cx = 150 - t * 26;
    const half = 3 + t * 15;
    rect(ctx, cx - half, y, half * 2, 1, '#c2a374');
    rect(ctx, cx - half, y, 2, 1, '#a7885d');
    rect(ctx, cx + half - 2, y, 2, 1, '#a7885d');
    if (bag.chance(0.3)) px(ctx, cx + bag.int(-half + 1, half - 2), y, '#d4b686');
  }

  // Grass either side, with tufts and a fence running off to the left.
  rect(ctx, 0, 92, SCENE_W, SCENE_H - 92, '#4c6b3d');
  for (let i = 0; i < 90; i++) {
    const x = bag.int(0, SCENE_W);
    const y = bag.int(94, SCENE_H - 2);
    px(ctx, x, y, bag.chance(0.5) ? '#5f8149' : '#3f5a33');
    if (bag.chance(0.3)) px(ctx, x, y - 1, '#6e9454');
  }
  for (let x = 8; x < 78; x += 14) {
    rect(ctx, x, 108, 2, 16, '#6d4a30');
    rect(ctx, x, 108, 1, 16, '#8a6240');
  }
  rect(ctx, 8, 112, 70, 2, '#6d4a30');
  rect(ctx, 8, 112, 70, 1, '#8a6240');

  // Big shadowy tree framing the left.
  rect(ctx, 22, 74, 8, 46, '#3a2a1d');
  rect(ctx, 24, 74, 3, 46, '#4a3624');
  for (let i = 0; i < 26; i++) {
    const a = bag.float(0, Math.PI * 2);
    const d = bag.float(0.2, 1);
    ellipse(ctx, 26 + Math.cos(a) * 30 * d, 58 + Math.sin(a) * 22 * d, bag.float(7, 13), bag.float(5, 9), '#2f4a2e');
  }
  for (let i = 0; i < 16; i++) {
    const a = bag.float(0, Math.PI * 2);
    const d = bag.float(0.1, 0.9);
    ellipse(ctx, 26 + Math.cos(a) * 27 * d, 54 + Math.sin(a) * 19 * d, bag.float(4, 8), bag.float(3, 6), '#3c5c37');
  }

  cottage(ctx, 112, 116);

  // Two cats waiting at the gate, already at home.
  softShadow(ctx, 152, 130, 12, 3, 0.22);
  const sean = catSprites(CAT_BY_ID.get('sean')!).sit;
  const powi = catSprites(CAT_BY_ID.get('powi')!).sit;
  ctx.drawImage(sean.canvas, 140, 108, sean.canvas.width * 0.72, sean.canvas.height * 0.72);
  ctx.drawImage(powi.canvas, 158, 112, powi.canvas.width * 0.66, powi.canvas.height * 0.66);

  return canvas;
}

function moonflower(ctx: Ctx, x: number, y: number, sway: number): void {
  ellipse(ctx, x, y, 5, 4, 'rgba(184,218,230,0.13)');
  linePx(ctx, x, y + 1, x + sway, y + 9, '#6d8b56');
  px(ctx, x + sway - 1, y + 6, '#87a566');
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    px(ctx, x + Math.round(Math.cos(a) * 2), y + Math.round(Math.sin(a) * 2), '#e6f0ec');
    px(ctx, x + Math.round(Math.cos(a) * 3), y + Math.round(Math.sin(a) * 3), '#c3d9d6');
  }
  px(ctx, x, y, '#f7e9b0');
}

function drawWell(): HTMLCanvasElement {
  const canvas = createCanvas(SCENE_W, SCENE_H);
  const ctx = context(canvas);
  const bag = new Bag(4242);

  sky(ctx, [
    [0, 40, '#182542'],
    [40, 70, '#233552'],
    [70, 90, '#31485f'],
    [90, 102, '#3f5a68'],
  ]);
  stars(ctx, bag, 40, 2, 72);
  ellipse(ctx, 158, 34, 20, 20, 'rgba(230,240,232,0.1)');
  ellipse(ctx, 158, 34, 13, 13, '#f4f1d8');
  ellipse(ctx, 154, 31, 4, 4, '#e4dfc1');
  ellipse(ctx, 163, 38, 3, 3, '#e4dfc1');
  ellipse(ctx, 161, 28, 2, 2, '#e4dfc1');

  hills(ctx, 82, '#22372f', 12, 8);
  hills(ctx, 94, '#1d2f27', 55, 6);

  // Moonlit meadow.
  rect(ctx, 0, 98, SCENE_W, SCENE_H - 98, '#2b4434');
  for (let i = 0; i < 120; i++) {
    const x = bag.int(0, SCENE_W);
    const y = bag.int(100, SCENE_H - 1);
    px(ctx, x, y, bag.chance(0.5) ? '#365440' : '#22392c');
    if (bag.chance(0.16)) px(ctx, x, y - 1, '#456b4b');
  }
  // A pale path leading up to the well.
  for (let y = 104; y < SCENE_H; y++) {
    const t = (y - 104) / (SCENE_H - 104);
    const cx = 112 + t * 4;
    const half = 4 + t * 20;
    rect(ctx, cx - half, y, half * 2, 1, '#4d6150');
  }

  // The old well: stone base, two posts, a shingled roof.
  const bx = 112;
  const by = 118;
  softShadow(ctx, bx, by + 2, 30, 5, 0.35);
  ellipse(ctx, bx, by - 16, 24, 5, '#1f2d25');
  for (let i = 0; i < 16; i++) {
    const half = Math.round(22 * Math.sqrt(Math.max(0, 1 - Math.pow((i - 8) / 9, 2))));
    rect(ctx, bx - half, by - 16 + i, half * 2, 1, i < 4 ? '#9aa294' : '#7d8a7c');
  }
  for (let i = 0; i < 14; i++) {
    const half = Math.round(17 * Math.sqrt(Math.max(0, 1 - Math.pow((i - 6) / 8, 2))));
    rect(ctx, bx - half, by - 10 + i, half * 2, 1, '#4c5a50');
  }
  // Stones around the rim.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ellipse(ctx, bx + Math.cos(a) * 20, by - 15 + Math.sin(a) * 4, 3, 2, i % 2 ? '#a3ab9c' : '#8d978a');
  }
  rect(ctx, bx - 24, by - 6, 3, 14, '#4a3524');
  rect(ctx, bx + 21, by - 6, 3, 14, '#4a3524');
  rect(ctx, bx - 25, by - 22, 3, 20, '#5c4029');
  rect(ctx, bx + 22, by - 22, 3, 20, '#5c4029');
  // Roof.
  for (let i = 0; i < 13; i++) {
    const half = 25 - Math.round(i * 1.6);
    rect(ctx, bx - half, by - 36 + i, half * 2, 1, i < 3 ? '#5e4a33' : '#4a3827');
  }
  rect(ctx, bx - 26, by - 24, 52, 2, '#3b2c1e');
  // Crank, rope, bucket.
  rect(ctx, bx - 20, by - 23, 40, 2, '#6d4a2c');
  rect(ctx, bx + 16, by - 22, 3, 5, '#8a6240');
  linePx(ctx, bx - 2, by - 22, bx - 2, by - 8, '#b9a67f');
  rect(ctx, bx - 5, by - 9, 7, 6, '#6d4a2c');
  rect(ctx, bx - 4, by - 8, 5, 4, '#95714c');

  moonflower(ctx, bx - 38, by - 2, -1);
  moonflower(ctx, bx - 27, by + 4, 1);
  moonflower(ctx, bx + 30, by - 1, 1);
  moonflower(ctx, bx + 40, by + 5, -1);
  moonflower(ctx, bx + 16, by + 8, 1);
  moonflower(ctx, bx - 16, by + 9, -1);

  // Mumu on the rim, tail up, exactly close enough.
  const mumu = catSprites(CAT_BY_ID.get('mumu')!).sit;
  ctx.drawImage(mumu.canvas, bx + 18, by - 42, mumu.canvas.width * 0.62, mumu.canvas.height * 0.62);

  for (let i = 0; i < 14; i++) {
    const x = bag.int(10, SCENE_W - 10);
    const y = bag.int(84, 132);
    px(ctx, x, y, bag.chance(0.5) ? '#d9e8a9' : '#a8c98c');
    if (bag.chance(0.4)) px(ctx, x, y, 'rgba(217,232,169,0.35)');
  }

  return canvas;
}

/** Art for one page of the story. Cat pages use the field-note portrait. */
export function storyArt(art: StoryArt): HTMLCanvasElement {
  if (art === 'arrival') return drawArrival();
  if (art === 'well') return drawWell();
  const profile = CAT_BY_ID.get(art);
  if (!profile) return drawArrival();
  return catPortrait(profile);
}
