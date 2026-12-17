# ELTAZIM — marketing site (university demo)

Astro (static) + Tailwind v4. Arabic (RTL) at `/`, English (LTR) at `/en`.

## Run locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Content

- Home copy: `src/i18n/ar.json`, `src/i18n/en.json`
- Inner pages copy: `src/i18n/pages.ar.json`, `src/i18n/pages.en.json`
- Partners (demo examples): `src/data/partners.json`
- Settings: `src/config.ts` (`APP_LIVE`, store links, contact details)

## Forms (Web3Forms — no database)

1. Get a free access key at https://web3forms.com (it is emailed to you).
2. Copy `.env.example` to `.env` and set `PUBLIC_WEB3FORMS_KEY`.
3. On Cloudflare Pages add the same variable. The key is public by design; never commit `.env`.

## Deploy (Cloudflare Pages, free)

1. Push this repo to GitHub (e.g. `eltazim-website`, branch `main`).
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Framework preset: Astro · Build command: `npm run build` · Output directory: `dist` · `NODE_VERSION` = 22 or newer.
4. Add `PUBLIC_WEB3FORMS_KEY` under environment variables.
5. The site appears at `eltazim.pages.dev` (or the nearest free name). Pushes to `main` deploy to production; other branches get preview links.
6. Optional: enable Web Analytics in the project settings.
7. Before the presentation: submit each form once and check the email arrives.

## Placeholders to replace

Logo (`src/components/Logo.astro`), phone mockup (`PhoneFrame.astro`), prices (`TODO` in the pricing copy), real partners, contact links, `public/og-image.png`.
