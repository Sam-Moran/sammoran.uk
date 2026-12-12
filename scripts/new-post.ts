import { existsSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { isKind, newPost, slugify } from '../src/lib/new-post';

const usage = 'Usage: bun run new <build|run> "Title of the post"';

const create = (kind = '', ...words: readonly string[]): string => {
  const title = words.join(' ').trim();
  const slug = slugify(title);
  if (!isKind(kind) || slug === '') throw new Error(usage);

  const path = join(import.meta.dir, '..', 'src', 'content', 'writing', `${slug}.md`);
  if (existsSync(path)) throw new Error(`${relative('.', path)} already exists`);

  const today = new Intl.DateTimeFormat('en-CA').format(new Date());
  writeFileSync(path, newPost(kind, title, today), { flag: 'wx' });
  return relative('.', path);
};

try {
  console.log(`Created ${create(...process.argv.slice(2))}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
