import { defineMiddleware } from 'astro:middleware';
import { breakByPhrase } from './lib/phrases';

/** 組み立てのとき、文章に改行（「。」ごと）と、改行してよい場所（文節の間）を入れる。 */
export const onRequest = defineMiddleware(async (_, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  return new Response(breakByPhrase(await response.text()), response);
});
