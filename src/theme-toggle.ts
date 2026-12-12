import { nextTheme, parseTheme, themeKey, themeLabel, type Theme } from './theme';

const read = (): Theme => {
  try {
    return parseTheme(localStorage.getItem(themeKey));
  } catch {
    return 'auto';
  }
};

const save = (theme: Theme): void => {
  try {
    if (theme === 'auto') localStorage.removeItem(themeKey);
    else localStorage.setItem(themeKey, theme);
  } catch {
    return;
  }
};

const show = (button: HTMLButtonElement, theme: Theme): void => {
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', theme);
  button.setAttribute('aria-label', themeLabel(theme));
  button.setAttribute('title', themeLabel(theme));
};

const current = (): Theme =>
  parseTheme(document.documentElement.getAttribute('data-theme'));

const connect = (button: HTMLButtonElement): void => {
  show(button, read());
  button.removeAttribute('hidden');
  button.addEventListener('click', () => {
    const theme = nextTheme(current());
    save(theme);
    show(button, theme);
  });
  window.addEventListener('pageshow', () => show(button, read()));
};

document.querySelectorAll<HTMLButtonElement>('.theme-toggle').forEach(connect);
