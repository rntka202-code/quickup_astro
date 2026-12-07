import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { buildLlmsTxt } from '../lib/llms';

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  return new Response(buildLlmsTxt(base), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
