import { charger, flat, type Screen } from './greeting';

const ORANGE = 'color: #d07a32';

const screen: Screen = {
  clear: () => console.clear(),
  show: ({ art, message }) => console.log(`%c${art}\n\n%c${message}`, ORANGE, ''),
};

// The browser console can only call what is on window.
// eslint-disable-next-line functional/immutable-data
Object.assign(window, { charge: charger(screen, setTimeout) });
screen.show(flat);
