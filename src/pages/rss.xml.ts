import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts } from '../content';
import { site } from '../site';

export const GET: APIRoute = async (context) =>
  rss({
    title: site.name,
    description: site.writingDescription,
    site: context.site ?? context.url,
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: `/writing/${id}/`,
    })),
    customData: '<language>en-gb</language>',
  });
