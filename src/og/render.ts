import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { card, cardSize } from './card';

const file = (path: string) => readFile(join(process.cwd(), path));

const font = async (weight: 400 | 700) => ({
  name: 'Plex',
  weight,
  data: await file(
    `node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-${weight}-normal.woff`,
  ),
});

export const renderCard = async (title: string): Promise<Uint8Array<ArrayBuffer>> => {
  const toad = await file('public/favicon.svg');
  const svg = await satori(
    card(title, `data:image/svg+xml;base64,${toad.toString('base64')}`),
    { ...cardSize, fonts: await Promise.all([font(400), font(700)]) },
  );
  return new Uint8Array(new Resvg(svg).render().asPng());
};
