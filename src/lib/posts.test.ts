import { describe, expect, test } from 'bun:test';
import { formatDate, newestFirst, readingMinutes, visible } from './posts';

const post = (id: string, date: string, draft = false) => ({
  id,
  data: { date: new Date(date), draft },
});

const older = post('older', '2026-01-01');
const newer = post('newer', '2026-06-01');
const unfinished = post('unfinished', '2026-03-01', true);

describe('newestFirst', () => {
  test('orders by date without changing the input', () => {
    const posts = [older, newer];

    expect(newestFirst(posts)).toEqual([newer, older]);
    expect(posts).toEqual([older, newer]);
  });
});

describe('visible', () => {
  test('hides drafts unless asked for them', () => {
    const posts = [older, unfinished];

    expect(visible(posts, { includeDrafts: false })).toEqual([older]);
    expect(visible(posts, { includeDrafts: true })).toEqual(posts);
  });
});

describe('readingMinutes', () => {
  test('is never less than a minute', () => {
    expect(readingMinutes('')).toBe(1);
  });

  test('counts words at 220 a minute', () => {
    expect(readingMinutes('word '.repeat(660))).toBe(3);
  });
});

describe('formatDate', () => {
  test('writes the date in British long form', () => {
    expect(formatDate(new Date('2026-03-05'))).toBe('5 March 2026');
  });
});
