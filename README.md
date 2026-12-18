# gaspersircelj.com

Personal site of Gašper Šircelj. Built with [Astro](https://astro.build), deployed as a static site.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Dev server at `localhost:4321` (shows drafts) |
| `npm run build`   | Production build to `./dist/`               |
| `npm run preview` | Preview the production build                |

## Writing a post

Add a Markdown file to `src/content/blog/`. Frontmatter:

```yaml
title: 'Post title'
description: 'One or two sentences. Used in lists, search results and link previews.'
pubDate: 'Jan 15 2026'
tags: ['Pharma']
heroImage: '../../assets/my-image.jpg' # optional, also used as the social preview image
draft: true # optional: visible in dev, left out of the live site, RSS and sitemap
```

Remove `draft: true` (or set it to `false`) to publish.

## Pages

- `/` home, `/journey` the Slovenia to Singapore ride, `/blog` writing.
- `/expertise` is planned: add `src/pages/expertise.astro` and uncomment its link in `src/components/Header.astro`.

Theme based on the Astro blog starter and [Bear Blog](https://github.com/HermanMartinus/bearblog/) (MIT). Inter font: SIL Open Font License, see `src/assets/fonts/Inter-OFL.txt`.
