import { describe, expect, test } from 'bun:test';
import { greeting } from './greeting';

describe('greeting', () => {
  test('cannot close the HTML comment it is written into', () => {
    expect(greeting).not.toContain('--');
  });
});
