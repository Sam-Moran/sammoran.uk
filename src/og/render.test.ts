import { describe, expect, test } from 'bun:test';
import { cardSize, titleSize } from './card';
import { renderCard } from './render';

describe('titleSize', () => {
  test('shrinks as the title grows', () => {
    expect(titleSize('Short')).toBeGreaterThan(titleSize('x'.repeat(50)));
    expect(titleSize('x'.repeat(50))).toBeGreaterThan(titleSize('x'.repeat(90)));
  });
});

describe('renderCard', () => {
  test('draws a PNG of the size link previews expect', async () => {
    const png = Buffer.from(await renderCard('Building our wedding website'));

    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(png.readUInt32BE(16)).toBe(cardSize.width);
    expect(png.readUInt32BE(20)).toBe(cardSize.height);
  });
});
