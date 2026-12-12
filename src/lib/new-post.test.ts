import { describe, expect, test } from 'bun:test';
import { isKind, newPost, slugify } from './new-post';

describe('slugify', () => {
  test('makes a title safe for a file name and URL', () => {
    expect(slugify("Manchester Marathon: what I'd change")).toBe(
      'manchester-marathon-what-id-change',
    );
    expect(slugify('  Café / 10K!  ')).toBe('cafe-10k');
  });

  test('is empty when there is nothing to use', () => {
    expect(slugify('?!')).toBe('');
  });
});

describe('newPost', () => {
  test('starts as a draft with the given title and date', () => {
    const post = newPost('run', 'A "quick" one', '2026-01-02');

    expect(post).toStartWith('---\ntitle: \'A "quick" one\'\n');
    expect(post).toContain('date: 2026-01-02\ndraft: true\n---\n');
  });

  test('uses double quotes when the title has an apostrophe', () => {
    expect(newPost('run', "What I'd change", '2026-01-02')).toContain(
      'title: "What I\'d change"',
    );
  });

  test('uses the headings for the kind of post', () => {
    expect(newPost('build', 'x', '2026-01-02')).toContain('## Approach');
    expect(newPost('run', 'x', '2026-01-02')).toContain('## The plan');
  });
});

describe('isKind', () => {
  test('accepts only known kinds', () => {
    expect(isKind('run')).toBe(true);
    expect(isKind('toString')).toBe(false);
  });
});
