# 0005. Portuguese under `/pt`, English without a prefix

- Status: accepted
- Date: 2026-12-28
- Context: PROJ-364; supersedes [ADR 0001](0001-locale-cookie-read-on-the-server.md)

## Context

With the locale in a cookie, both languages shared one URL, and a crawler that sends no `Accept-Language` only ever saw English. ADR 0001 accepted that and asked to revisit it if indexing the Portuguese version started to matter. It does now: the site should be found by searches in Portuguese.

## Decision

- **Portuguese lives at `/pt`, `/pt/audio` and `/pt/dev`. English keeps `/`, `/audio` and `/dev`**, so existing links still work.
- **Every page is under `src/app/[lang]/`**, and `src/proxy.ts` maps the public URLs onto it (the rule is the pure function `routeLocale` in `src/i18n/locale.ts`): an unprefixed path is rewritten to `/en/*`, and `/en/*` itself redirects to the unprefixed URL.
- **Unprefixed paths still detect the language.** A visitor whose cookie or `Accept-Language` prefers Portuguese gets a temporary redirect to `/pt/*`. A `/pt/*` URL never redirects.
- **The language switcher navigates** to the same page in the other language and stores the choice in the `locale` cookie, which wins over `Accept-Language`.
- **Each page declares its own canonical and the hreflang alternates** (`en`, `pt-BR`, `x-default`); the sitemap lists both languages.
- **The canonical domain is `www.felipepenteado.com.br`**, since the domain without `www` redirects to it. If that is ever flipped in Vercel, change `SITE_URL` with it.

## Alternatives considered

- **Portuguese without a prefix, English under `/en`.** It would change the language of every URL already shared.
- **`/en` and `/pt` both prefixed.** Symmetric, but it moves every current URL for no gain.
- **No detection, only the switcher.** Portuguese speakers opening the bare domain would land in English, which they don't today.

## Consequences

- Pages are prerendered in both languages instead of rendered per request. The Audio page refreshes its Testimonials every five minutes.
- Internal links must go through `localePath`, or they leave the visitor's language.
- OG images are per language, and named after the internal route (`/en/dev/opengraph-image/…`), so the proxy lets those through.
- An unknown address needs the `[lang]/[...rest]` catch-all to render the 404 page inside the root layout.
