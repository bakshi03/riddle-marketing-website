// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://riddle-marketing.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The /proekti/ case-study section was removed (no case studies, per the
  // rebuild constitution). Send old links to the homepage instead of 404ing.
  // Static output only supports literal redirect sources, so the known old
  // case slugs are enumerated rather than a wildcard.
  redirects: {
    '/proekti': '/',
    '/proekti/21cutz': '/',
    '/proekti/scaff-rent': '/',
    '/proekti/hairsupply28': '/',
    '/proekti/djidji-stil': '/',
  },
  integrations: [
    sitemap({
      // The booking thank-you page is noindex and only reachable via the
      // cal.com redirect, so it stays out of the sitemap.
      filter: (page) => !page.includes('/blagodarim/'),
    }),
  ],
});
