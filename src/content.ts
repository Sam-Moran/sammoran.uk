// The only module that knows posts come from Astro's content collections.
import { getCollection } from 'astro:content';
import { newestFirst, visible } from './lib/posts';

export const getPosts = async () =>
  newestFirst(
    visible(await getCollection('writing'), { includeDrafts: import.meta.env.DEV }),
  );
