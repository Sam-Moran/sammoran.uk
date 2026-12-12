import { describe, expect, mock, test } from 'bun:test';
import { battery, charger, flat, htmlComment, type Frame } from './greeting';

const cells = (art: string): number => art.split('\n')[1]?.match(/\|/g)?.length ?? 0;

const charge = (): Frame[] => {
  const show = mock<(frame: Frame) => void>(() => undefined);
  charger({ clear: () => undefined, show }, (run) => run())();
  return show.mock.calls.map(([frame]) => frame);
};

describe('battery', () => {
  test('fills in proportion to the charge', () => {
    expect([10, 55, 100].map((percent) => cells(battery(percent)))).toEqual([2, 11, 20]);
  });
});

describe('charger', () => {
  test('charges upwards and finishes full', () => {
    const frames = charge();

    expect(frames.map((frame) => cells(frame.art))).toEqual([5, 8, 11, 14, 17, 20]);
    expect(frames.at(-1)?.message).toStartWith('Fully charged.');
  });
});

describe('greeting', () => {
  test('cannot close the HTML comment it is written into', () => {
    const body = htmlComment(flat).slice('<!--'.length, -'-->'.length);

    expect(body).not.toContain('--');
  });
});
