import type { APIRoute } from 'astro';
import { SITE } from '../config/site';

/** 검색엔진 + 생성형 AI 크롤러(GEO) 모두 허용 */
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
  'Yeti',
  'Daum',
  'meta-externalagent',
  'CCBot',
  'cohere-ai',
  'MistralAI-User',
  'DuckAssistBot',
];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...AI_BOTS.flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', '']),
    `Sitemap: ${base}/sitemap-index.xml`,
    '',
    `# LLM용 사이트 요약: ${base}/llms.txt`,
    `# LLM용 전체 본문: ${base}/llms-full.txt`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
