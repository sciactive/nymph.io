// /src/routes/sitemap.xml/+server.ts
import type { RequestHandler } from '@sveltejs/kit';
import { response } from 'super-sitemap/sveltekit';

export const prerender = true;

export const GET: RequestHandler = async () => {
  return await response({
    origin: 'https://nymph.io'
  });
};
