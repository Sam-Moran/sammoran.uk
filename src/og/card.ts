export interface Node {
  readonly type: string;
  readonly props: Readonly<Record<string, unknown>>;
}

export const cardSize = { width: 1200, height: 627 } as const;

const colour = {
  background: '#1b232d',
  text: '#e3e8ee',
  muted: '#9aa6b4',
  accent: '#e9a86e',
} as const;

const element = (
  type: string,
  style: Readonly<Record<string, string | number>>,
  children?: string | readonly Node[],
): Node => ({ type, props: { style: { display: 'flex', ...style }, children } });

export const titleSize = (title: string): number => {
  if (title.length <= 36) return 82;
  if (title.length <= 70) return 66;
  return title.length <= 110 ? 52 : 44;
};

const square = element('div', {
  width: 18,
  height: 18,
  marginRight: 16,
  background: colour.accent,
});

export const card = (title: string, toad: string): Node =>
  element(
    'div',
    {
      ...cardSize,
      flexDirection: 'column',
      padding: '72px 80px',
      background: colour.background,
      color: colour.text,
      fontFamily: 'Plex',
    },
    [
      element('div', { height: 444, alignItems: 'center', gap: 48 }, [
        element('div', { width: 692, flexDirection: 'column' }, [
          element('div', { fontSize: 32, color: colour.muted }, 'Sam Moran'),
          element('div', {
            width: 80,
            height: 9,
            flexShrink: 0,
            margin: '28px 0',
            background: colour.accent,
          }),
          element(
            'div',
            { fontSize: titleSize(title), fontWeight: 700, lineHeight: 1.12 },
            title,
          ),
        ]),
        { type: 'img', props: { src: toad, width: 300, height: 300 } },
      ]),
      element(
        'div',
        { alignItems: 'center', fontSize: 30, fontWeight: 700, color: colour.accent },
        [square, element('div', {}, 'sammoran.uk')],
      ),
    ],
  );
