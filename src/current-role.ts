import { period } from './period';

const today = new Date().toISOString().slice(0, 7);

document.querySelectorAll<HTMLElement>('[data-since]').forEach((element) => {
  element.replaceChildren(period(element.dataset['since'] ?? today, undefined, today));
});
