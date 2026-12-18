# Astro Starter Kit: Blog

```sh
npm create astro@latest -- --template blog
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

Features:

- ✅ Minimal styling (make it your own!)
- ✅ 100/100 Lighthouse performance
- ✅ SEO-friendly with canonical URLs and Open Graph data
- ✅ Sitemap support
- ✅ RSS Feed support
- ✅ Markdown & MDX support

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

The `src/content/` directory contains "collections" of related Markdown and MDX documents. Use `getCollection()` to retrieve posts from `src/content/blog/`, and type-check your frontmatter using an optional schema. See [Astro's Content Collections docs](https://docs.astro.build/en/guides/content-collections/) to learn more.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 📈 Traffic analytics

The site uses [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/): no cookies, no consent banner needed, free. The beacon script is added in `src/components/BaseHead.astro`, which every page uses, and only loads on production builds (`npm run build`), so local dev visits are not counted.

**Get the token (one time):**

1. Cloudflare dashboard > **Analytics & Logs > Web Analytics** > **Add a site**.
2. Enter `gaspersircelj.com`. Because the domain is proxied through Cloudflare, it may offer automatic setup. Choose the **manual JS snippet** option instead, so automatic injection and this beacon do not both run.
3. Copy the `token` value from the snippet (`data-cf-beacon='{"token": "..."}'`).

**Add the token:** the site builds on Cloudflare Pages (project `gaspersircelj-com`). Go to Workers & Pages > `gaspersircelj-com` > Settings > Variables and Secrets, add `PUBLIC_CF_ANALYTICS_TOKEN` for Production (as plain text, not a secret), then redeploy. Locally: copy `.env.example` to `.env`. If the build host has no env settings, paste the token into `CF_ANALYTICS_TOKEN` in `src/consts.ts` instead. The token is public by design, it ships in every page's HTML. With no token, the beacon is simply left out.

**View the stats:** Cloudflare dashboard > **Analytics & Logs > Web Analytics** > `gaspersircelj.com`. Visits, page views, top pages, referrers, countries and Core Web Vitals. Data shows up a few minutes after the first deploy with the token.

## 👀 Want to learn more?

Check out [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Credit

This theme is based off of the lovely [Bear Blog](https://github.com/HermanMartinus/bearblog/).
