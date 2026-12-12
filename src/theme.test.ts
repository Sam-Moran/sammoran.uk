import { describe, expect, test } from 'bun:test';
import { nextTheme, parseTheme, themeLabel } from './theme';

describe('parseTheme', () => {
  test('keeps a chosen theme', () => {
    expect(parseTheme('light')).toBe('light');
    expect(parseTheme('dark')).toBe('dark');
  });

  test('follows the device when there is no usable choice', () => {
    expect(parseTheme(null)).toBe('auto');
    expect(parseTheme('purple')).toBe('auto');
  });
});

describe('nextTheme', () => {
  test('cycles through auto, light and dark', () => {
    expect(nextTheme('auto')).toBe('light');
    expect(nextTheme('light')).toBe('dark');
    expect(nextTheme('dark')).toBe('auto');
  });
});

describe('themeLabel', () => {
  test('says what is showing and what a tap does', () => {
    expect(themeLabel('light')).toBe('Theme: light. Switch to dark');
  });
});
