import { type CollectionEntry, getCollection } from 'astro:content';

/**
 * Posts that are live on the site, newest first.
 * Posts marked `draft: true` are visible in `npm run dev` but left out of
 * the production build, the RSS feed and the sitemap.
 */
export async function getPublishedPosts(): Promise<CollectionEntry<'blog'>[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
