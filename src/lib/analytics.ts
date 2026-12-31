// Google tag configuration. No tag ships unless the owner sets the env var at
// build time — a hardcoded ID here would mean every build (local, preview,
// staging) silently tracks visitors with no consent UI reviewed for that
// environment. Keep the no-env default at "no tracking code, no banner".
export const GTM_ID: string = import.meta.env.PUBLIC_GTM_ID || '';
export const GA4_ID: string = import.meta.env.PUBLIC_GA4_ID || '';
export const HAS_TAGS: boolean = Boolean(GTM_ID || GA4_ID);
