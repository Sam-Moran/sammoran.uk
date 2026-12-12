export type Theme = 'auto' | 'light' | 'dark';

export const themeKey = 'theme';

const after = { auto: 'light', light: 'dark', dark: 'auto' } as const;

export const parseTheme = (stored: string | null): Theme =>
  stored === 'light' || stored === 'dark' ? stored : 'auto';

export const nextTheme = (theme: Theme): Theme => after[theme];

export const themeLabel = (theme: Theme): string =>
  `Theme: ${theme}. Switch to ${nextTheme(theme)}`;
