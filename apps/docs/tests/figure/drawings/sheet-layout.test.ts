import { describe, expect, test } from 'bun:test';

import {
  kindOf,
  lineBoxes,
  lineMarkAt,
  lineRows,
  lineTextAt,
  noteHeight,
  sheetHeight,
  wrapText,
} from '@/figure/drawings/sheet-layout';

const FILE = { x: 100, y: 40, width: 300 };
const NOTE = { ...FILE, isNote: true };

describe('the lines of a sheet', () => {
  test('wrap a long text at word boundaries, never splitting a word', () => {
    expect(wrapText('read the plan before you change it', 12)).toEqual(['read the', 'plan before', 'you change', 'it']);
  });

  test('stack one under another without overlapping, inside the sheet', () => {
    const boxes = lineBoxes(FILE, [{ text: 'one' }, { text: 'two', kind: 'link' }, { text: 'three' }]);
    boxes.slice(1).forEach((box, index) => {
      const above = boxes[index];
      expect(above && box.y >= above.y + above.height).toBe(true);
    });
    boxes.forEach(box => {
      expect(box.x).toBeGreaterThan(FILE.x);
      expect(box.x + box.width).toBeLessThan(FILE.x + FILE.width);
    });
  });

  test('start below the head of a file, and nearer the top on a note', () => {
    const [fileLine] = lineBoxes(FILE, [{ text: 'one' }]);
    const [noteLine] = lineBoxes(NOTE, [{ text: 'one' }]);
    expect(fileLine && noteLine && noteLine.y < fileLine.y).toBe(true);
  });

  test('a long rule wraps onto more rows and grows the sheet, a plain line never wraps', () => {
    const long = 'a rule that runs far longer than the width of the sheet it stands in allows';
    const [rule] = lineBoxes(FILE, [{ text: long }]);
    const [plain] = lineBoxes(FILE, [{ text: long, kind: 'note' }]);
    expect(rule?.rows.length).toBeGreaterThan(1);
    expect(plain?.rows).toEqual([long]);
    expect(sheetHeight(FILE, [{ text: long }])).toBeGreaterThan(sheetHeight(FILE, [{ text: 'short' }]));
  });

  test('a sheet ends below its last line', () => {
    const lines = [{ text: 'one' }, { text: 'two' }];
    const last = lineBoxes(FILE, lines).at(-1);
    expect(last && FILE.y + sheetHeight(FILE, lines) > last.y + last.height).toBe(true);
  });

  test('a note holds plain lines by default, a file holds rules', () => {
    expect(kindOf(NOTE, undefined)).toBe('note');
    expect(kindOf(FILE, undefined)).toBe('rule');
    expect(kindOf(NOTE, 'quote')).toBe('quote');
  });

  test('a line that changes at a step is as tall as the longer of its two texts', () => {
    const long = 'a rule that runs far longer than the width of the sheet it stands in allows';
    const [changed] = lineBoxes(FILE, [{ text: 'short', change: { before: { text: long } } }]);
    const [plain] = lineBoxes(FILE, [{ text: long }]);
    expect(changed?.height).toBe(plain?.height);
    expect(changed?.rows).toEqual(['short']);
  });

  test('the rows of a line are wrapped from its own text', () => {
    const [box] = lineBoxes(FILE, [{ text: 'one' }]);
    expect(lineRows('rule', 'the old text', box?.width ?? 0)).toEqual(['the old text']);
  });

  test('a note of one line is as tall as its head, one row of 22 and its foot', () => {
    expect(noteHeight(1)).toBe(30 + 22 + 14);
    expect(sheetHeight(NOTE, [{ text: 'nothing is written' }])).toBe(noteHeight(1));
  });
});

describe('the places inside a line', () => {
  test('the text and the mark stand inside the box of the line, the mark at its end', () => {
    const [box] = lineBoxes(FILE, [{ text: 'one' }]);
    if (!box) throw new Error('no line');
    const text = lineTextAt(box);
    const mark = lineMarkAt(box);
    expect(text.x).toBeGreaterThan(box.x);
    expect(mark.x).toBeGreaterThan(text.x);
    expect(mark.x).toBeLessThan(box.x + box.width);
    [text, mark].forEach(({ y }) => {
      expect(y).toBeGreaterThan(box.y);
      expect(y).toBeLessThan(box.y + box.height);
    });
  });
});
