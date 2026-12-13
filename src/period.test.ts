import { describe, expect, test } from 'bun:test';
import { period } from './period';

describe('period', () => {
  test('counts both the first and last month, as LinkedIn does', () => {
    expect(period('2023-01', '2024-08')).toBe('Jan 2023 to Aug 2024 · 1 yr 8 mos');
    expect(period('2008-12', '2019-02')).toBe('Dec 2008 to Feb 2019 · 10 yrs 3 mos');
  });

  test('leaves out whichever part is zero', () => {
    expect(period('2010-03', '2013-02')).toBe('Mar 2010 to Feb 2013 · 3 yrs');
    expect(period('2021-08', '2021-10')).toBe('Aug 2021 to Oct 2021 · 3 mos');
    expect(period('2006-06', '2008-06')).toBe('Jun 2006 to Jun 2008 · 2 yrs 1 mo');
  });

  test('gives no length for a current role when today is not known', () => {
    expect(period('2024-08')).toBe('Aug 2024 to present');
  });

  test('counts a current role up to today', () => {
    expect(period('2024-08', undefined, '2026-12')).toBe(
      'Aug 2024 to present · 2 yrs 5 mos',
    );
    expect(period('2024-08', undefined, '2027-07')).toBe('Aug 2024 to present · 3 yrs');
  });
});
