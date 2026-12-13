# Octarq website

The public website and documentation for [Octarq](https://github.com/octarq-org/octarq).
Astro builds both the landing page and the docs. Cloudflare Worker `octarq-docs` serves
`https://docs.octarq.org`.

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
