# Octarq website

The public documentation site for [Octarq](https://github.com/octarq-org/octarq).
Astro builds the docs and landing page. Cloudflare Worker `octarq-docs` serves
`https://docs.octarq.org`.

## Scope

- This repository is the single source of truth for product documentation: start,
  core features, plugins, architecture, guides, API reference, and `llms.txt`.
- The commercial site `https://octarq.org` (marketing, pricing, checkout, legal) is
  built from `octarq-pro/web`. Do not add pricing, checkout, buy, or legal pages here.
- In-app Help docs are embedded with each plugin or module and stay separate from this site.
- Full source-of-truth and release-linkage rules live in `octarq-pro/docs/WEBSITE-BOUNDARY.md`.

## Build

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
```

The build reads the committed `public/openapi.json`. Do not regenerate it here. It is a
snapshot of the core API for the release pinned in `.octarq-version`.

## Pinned core release

`.octarq-version` holds the core release tag. Two checks keep the site honest:

- `node scripts/check-openapi.mjs` downloads `openapi.json` from that release and fails
  when `public/openapi.json` differs.
- `node scripts/check-brand.mjs` compares `src/components/Header.astro` with `ARCH_PATH`
  from the pinned core source.

Both run in CI. To move to a new core release, update `.octarq-version`, download the
release asset over `public/openapi.json`, and open a PR.

## Deploy

`.github/workflows/website.yml` builds every PR, deploys a Cloudflare preview on PRs,
and deploys production on `main`, release tags, or manual dispatch. The `preview` and
`production` environments hold `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
