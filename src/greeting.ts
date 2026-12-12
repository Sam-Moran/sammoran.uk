import { site } from './site';

const CELLS = 20;
const STEPS = [25, 40, 55, 70, 85, 100];
const FIVE_HUNDRED_MS = 500;

export interface Frame {
  art: string;
  message: string;
}

export interface Screen {
  clear: () => void;
  show: (frame: Frame) => void;
}

export type Schedule = (run: () => void, delayMs: number) => void;

export const battery = (percent: number): string => {
  const filled = Math.round((percent / 100) * CELLS);
  const row = '|'.repeat(filled).padEnd(CELLS);
  return [
    ' ┌──────────────────────┐',
    ` │ ${row} ├─┐`,
    ` │ ${row} │ │   ${percent}%`,
    ` │ ${row} ├─┘`,
    ' └──────────────────────┘',
  ].join('\n');
};

const frame = (percent: number, headline: string): Frame => ({
  art: battery(percent),
  message: [
    headline,
    `The code for this site is at ${site.github}/sammoran.uk`,
    `Come and say hello at ${site.email}`,
  ].join('\n'),
});

export const flat = frame(
  10,
  'Having a nosey? Type charge() in the console to plug me in.',
);

export const htmlComment = ({ art, message }: Frame): string =>
  `<!--\n${art}\n\n${message}\n-->`;

export const charger = (screen: Screen, schedule: Schedule) => (): string => {
  STEPS.forEach((percent, step) => {
    const headline =
      percent === 100 ? 'Fully charged. Thanks for the boost. ᕕ( ᐛ )ᕗ' : 'Charging';
    schedule(
      () => {
        screen.clear();
        screen.show(frame(percent, headline));
      },
      (step + 1) * FIVE_HUNDRED_MS,
    );
  });
  return 'Plugging in';
};
