import { describe, expect, test } from 'bun:test';

import { OPTION_HEIGHT, bubbleLineAt, optionAt, optionsHeight } from '@/visual/pages/for-humans/chat-bubble-layout';

const BOX = { x: 40, y: 60, width: 200, height: optionsHeight(3, false) };

describe('the layout of a chat bubble', () => {
  test('a question takes the room of one line above the options', () => {
    const lineRoom = bubbleLineAt(BOX, 1).y - bubbleLineAt(BOX, 0).y;
    expect(optionsHeight(3, true) - optionsHeight(3, false)).toBe(lineRoom);
    expect(optionAt(BOX, 0, true).y - optionAt(BOX, 0, false).y).toBe(lineRoom);
  });

  test('the options stand under the title, one row apart, inside the bubble', () => {
    const rows = [0, 1, 2].map(index => optionAt(BOX, index, false).y);
    expect(rows[0]).toBeGreaterThan(bubbleLineAt(BOX, 0).y);
    expect(rows.slice(1).map((y, index) => y - (rows[index] ?? 0))).toEqual([OPTION_HEIGHT, OPTION_HEIGHT]);
    expect((rows[2] ?? 0) + OPTION_HEIGHT / 2).toBeLessThan(BOX.y + BOX.height);
  });
});
