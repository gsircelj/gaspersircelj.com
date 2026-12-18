// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Gašper Šircelj — Pharma consultant & writer';
export const SITE_DESCRIPTION = 'CS engineer turned pharma consultant. Cycled Slovenia to Singapore. Writing about what I\'m learning along the way.';

// Cloudflare Web Analytics beacon token (public, it ships in the page HTML anyway).
// Set PUBLIC_CF_ANALYTICS_TOKEN in the build environment to override, or paste the token here.
// Leave both empty to disable the beacon. See README > Traffic analytics.
export const CF_ANALYTICS_TOKEN: string =
	import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '';
