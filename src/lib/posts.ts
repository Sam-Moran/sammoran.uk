interface Dated {
  readonly data: { readonly date: Date; readonly draft: boolean };
}

const wordsPerMinute = 220;

export const newestFirst = <T extends Dated>(posts: readonly T[]): T[] =>
  posts.toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const visible = <T extends Dated>(
  posts: readonly T[],
  { includeDrafts }: { includeDrafts: boolean },
): T[] => posts.filter((post) => includeDrafts || !post.data.draft);

export const readingMinutes = (text: string): number => {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
};

export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
