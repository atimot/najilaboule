import { defineMiddleware } from 'astro:middleware';
import { breakByPhrase } from './redesign/phrases';

/** 試作のページだけ、コーポレートサイトと同じ改行（「。」ごとと、文節の間）にする。 */
export const onRequest = defineMiddleware(async ({ url }, next) => {
  const response = await next();
  if (!url.pathname.startsWith('/redesign')) return response;
  return new Response(breakByPhrase(await response.text()), response);
});
