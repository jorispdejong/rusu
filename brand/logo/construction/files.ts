import type { Ellipse } from '#logo/geometry/ellipse.ts';
import { loopsToPath } from '#logo/geometry/path.ts';
import { difference } from '#logo/geometry/regions.ts';
import type { Files } from '#logo/draw/files.ts';
import { flat } from '#logo/draw/flat.ts';
import { bridges } from '#logo/mark/bridges.ts';
import { build } from '#logo/mark/build.ts';
import { SETTINGS } from '#logo/mark/settings.ts';

import { frame } from './frame.ts';
import { SHADING, layeredShaded } from './layered-shading.ts';
import { RIBBON_TONES, ribbonShaded } from './ribbon-shading.ts';

const INK = '#0b0b0c';
const PAPER = '#f8f5f0';
const GUIDE = '#d6d1ca';
const ACCENT = '#d85a30';
const FIT = '#e0245e';
const FLAT_FILLS = ['#c9c8c6', '#8e8e8f', '#9c9c9d', '#8e8e8f'];
const STEP_WIDTH = 0.014;
const FIT_WIDTH = 0.012;
const OUTLINE_WIDTH = 0.03;

const grown = (e: Ellipse, by: number): Ellipse => ({ c: e.c, rx: e.rx + by, ry: e.ry + by, rot: e.rot });

const stroke = (ds: string[], colour: string, width: number): string => ds.map(d => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

const outline = (ds: string[], colour: string): string => ds.map(d => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${STEP_WIDTH}" stroke-linejoin="round"/>`).join('');

export function constructionFiles(): Files {
  const mark = build(SETTINGS);
  const mouths = mark.loops.map((e, k) => loopsToPath(difference(e, [grown(mark.cover(k), SETTINGS.ribbon)])));
  const rimBridges = bridges(mark.loops);
  const gap = SETTINGS.gap;
  const geometry = { params: SETTINGS, shading: SHADING, loops: mark.loops, paths: { loops: mark.whole, lobes: mark.lobes, mouths, arcs: mark.arcs, hole: mark.hole, bridges: rimBridges } };
  return {
    'filled.svg': frame(ribbonShaded(mark.lobes, mouths, RIBBON_TONES.grey, 'f')),
    'filled-on-dark.svg': frame(ribbonShaded(mark.lobes, mouths, RIBBON_TONES.onDark, 'k')),
    'duotone.svg': frame(ribbonShaded(mark.lobes, mouths, RIBBON_TONES.green, 'g')),
    'outline.svg': frame(stroke(mark.arcs, INK, OUTLINE_WIDTH)),
    'mono.svg': frame(flat(mark, '#1c1c1d', gap, PAPER).body),
    'flat.svg': frame(mark.lobes.map((d, k) => `<path d="${d}" fill="${FLAT_FILLS[k]}" stroke="${PAPER}" stroke-width="${gap / 2}" stroke-linejoin="round"/>`).join('')),
    'step1-loop.svg': frame(stroke([mark.whole[0]], INK, STEP_WIDTH)),
    'step2-four.svg': frame(stroke(mark.whole, INK, STEP_WIDTH)),
    'step3-weave.svg': frame(stroke(mark.whole, GUIDE, STEP_WIDTH) + stroke(mark.lobes, INK, STEP_WIDTH)),
    'step4-ribbon.svg': frame(stroke(mark.lobes, INK, STEP_WIDTH) + stroke(mouths, ACCENT, STEP_WIDTH)),
    'step4-bridges.svg': frame(outline(mark.lobes, INK) + outline(rimBridges, ACCENT)),
    'fit-lines.svg': frame(stroke(mark.lobes, FIT, FIT_WIDTH)),
    'fit-arcs.svg': frame(stroke(mark.arcs, FIT, FIT_WIDTH)),
    'shaded.svg': layeredShaded(mark, SHADING['shaded'], 'shaded'),
    'shaded-green.svg': layeredShaded(mark, SHADING['shaded-green'], 'shadedgreen'),
    'geometry.json': JSON.stringify(geometry, null, 2),
  };
}
