const templates = {
  build: [
    'Problem',
    'Approach',
    'How it shipped',
    'What went right',
    'What went wrong',
    'What I would change',
  ],
  run: [
    'The goal',
    'The plan',
    'How it went',
    'What went right',
    'What went wrong',
    'What I would change',
  ],
} as const;

export type Kind = keyof typeof templates;

export const isKind = (value: string): value is Kind => Object.hasOwn(templates, value);

export const slugify = (title: string): string =>
  title
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\p{Mark}'’]/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Quoted the way Prettier would, so a new post passes the format check untouched.
const quoted = (value: string): string =>
  value.split("'").length > value.split('"').length
    ? JSON.stringify(value)
    : `'${value.replaceAll("'", "''")}'`;

export const newPost = (kind: Kind, title: string, date: string): string => {
  const frontMatter = [
    '---',
    `title: ${quoted(title)}`,
    "summary: ''",
    `date: ${date}`,
    'draft: true',
    '---',
  ].join('\n');
  const sections = templates[kind].map((heading) => `## ${heading}`);
  return `${[frontMatter, ...sections].join('\n\n')}\n`;
};
