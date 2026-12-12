import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../content';
import { renderCard } from '../../og/render';

export const getStaticPaths = (async () =>
  (await getPosts()).map((post) => ({
    params: { slug: post.id },
    props: { title: post.data.title },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ title: string }> = async ({ props }) =>
  new Response(await renderCard(props.title), {
    headers: { 'Content-Type': 'image/png' },
  });
