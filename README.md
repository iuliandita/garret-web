# garret-web

The website for [garret](https://github.com/iuliandita/garret), a free, local-first writing studio for novelists.

Primary domain: [usegarret.com](https://usegarret.com).

The Manuscript site is built with Astro, TypeScript, and native CSS. English and German pages cover features, planning, editorial review, publishing, common questions, downloads, getting started, and privacy. The main download suggests a platform without hiding other choices. Theme selection and image enlargement are progressive enhancements; reading and downloading work without JavaScript.

Published at [usegarret.com](https://usegarret.com), with English and German pages. The www host redirects to the root while preserving paths and queries.

- [Website specification](docs/website-spec.md)
- [Interactive visual guide](docs/visual-guide.html)
- [Implementation plan](docs/implementation-plan.md)
- [Media sources and credits](docs/media/README.md)

To view the guide locally, run `python -m http.server 8000 --bind 127.0.0.1` from this repository and open `http://127.0.0.1:8000/docs/visual-guide.html`.

## Development

Use Bun 1.5.0 and Node.js 22.23.4+ (Node 26 in CI).

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun test scripts/*.test.mjs
bun run build
bun run check:output
bun run preview
```

Default builds are previews: noindex, disallowed crawling, no official canonical URLs, and an empty sitemap. For the official site only, run `SITE_ENV=production bun run build`. Production builds emit canonical URLs, language alternates, social metadata, application structured data, breadcrumb and question structured data, and a sitemap of every indexable page. The production robots file allows all crawlers; previews disallow them. These are crawler requests, not access controls.

Release links are curated in `src/data/releases.ts`. Check the actual release assets before updating them. A null platform asset shows an honest release-listing fallback. macOS keeps separate Apple Silicon and Intel choices.

## Deployment

`wrangler.jsonc` targets Cloudflare Workers Static Assets, with no Worker script or backend. For local routing/header checks, build and run `bunx wrangler dev --local`. Paid hosting is not configured. Authentication stays in the environment, never in this repository.

Build and deploy the reviewed release from `main`:

```sh
git switch main
git pull --ff-only origin main
SITE_ENV=production bun run deploy
```

The deploy script refuses an unset or nonproduction `SITE_ENV`, tracked or untracked changes, any branch other than `main`, and a HEAD that differs from the current remote `origin/main` tip. It builds and checks production output, rechecks the clean tree and release tip, then runs the pinned Wrangler with `deploy --strict`. It requires network access to read the remote branch; authentication stays in the environment. A failed build or output check stops deployment. Running this command is a separate, explicitly authorized release action.

The root custom domain is configured in `wrangler.jsonc`. A Cloudflare redirect sends www to the root, preserving path and query. Keep workers.dev and version preview URLs disabled for production. Build remote previews separately with the default noindex output, and verify crawler headers before publication.

Verify HTTPS, both languages, canonical URLs, download links, static headers, and the www redirect after each release. The old GitHub Pages transition is maintained in the application repository, with useful old anchors, retained media paths, and visible fallback links.

Cloudflare Web Analytics is configured at the edge for the production hostname. Do not add another beacon in Astro or hosting settings. Google Search Console uses DNS verification and the production sitemap; it adds no website script. The localized privacy pages describe website measurement separately from the offline application.

`develop` is the integration branch; `main` is the release branch. Changes land through pull requests. Feature branches are squashed into `develop`; release promotions use merge commits.

Licensed under GPL-3.0-or-later. Download artifacts remain in the application repository's GitHub releases.

## Contributing and reporting

See [contributor checks](CONTRIBUTING.md), the [documentation map](docs/README.md),
and [private security reporting](SECURITY.md). Website bugs belong in this
repository; application bugs and platform qualification belong in the
[application repository](https://github.com/iuliandita/garret).
Build checks verify emitted website output, not native application behavior or live deployment.

Made by [Iulian Dita](https://iuliandita.com). [Other projects](https://iuliandita.com/projects/).
