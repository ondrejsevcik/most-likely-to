# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page SvelteKit (TypeScript) app that shows random "Most Likely To" party-game questions. It is built to fully static files and served by Cloudflare Workers static assets at https://most-likely-to.ondrejsevcik.com. Keep changes minimal; the core flow is: start screen, then "Start" shows a question and "See next" loads another.

## Commands

- `npm install` once to install dependencies
- `npm run dev`: dev server at http://localhost:5173 (`npm run dev -- --open` also opens a browser tab)
- `npm run build` / `npm run preview`: static build into `build/`, served at http://localhost:4173
- `npm run deploy`: build and `wrangler deploy` by hand (needs `wrangler login`; normally Cloudflare Workers Builds deploys on push to `main`)
- `npm run check`: `svelte-kit sync` + svelte-check type checking
- `npm run lint`: prettier `--check` + eslint; `npm run format` auto-fixes formatting
- `npm run test`: Playwright E2E (builds and runs `preview` on port 4173 itself; run `npx playwright install` once first). Single test: `npx playwright test -g "<test name>"`
- `npm run test:unit`: Vitest, picks up `src/**/*.{test,spec}.{js,ts}` (e.g. `src/lib/questions.test.ts`). Single file: `npx vitest run path/to/file.test.ts`

Node 22.x per `engines`. Prettier style: tabs, single quotes, no trailing commas, width 100.

## README

`README.md` is for players, not developers: what the game is, how to play, the link. Keep it short and non-technical; tech stack, commands and deployment notes belong in this file. Its screenshot is `docs/screenshot.png` (a 390px-wide phone viewport at 2x, cropped to the card). If the UI changes visibly, retake it from `npm run preview`.

## Public repo: no secrets or personal data

This repository is public. Never commit:

- Secrets: API tokens, Cloudflare or other credentials, `.env` / `.dev.vars` contents.
- Cloudflare account details: account ID, zone ID, Worker or deployment IDs, dashboard URLs. `wrangler.jsonc` deliberately has no `account_id`; Workers Builds supplies it.
- Personal data (PII): email addresses, phone numbers, IP addresses, real names other than the author's, screenshots of dashboards.

Local secrets go in gitignored `.env` or `.dev.vars`. Before committing, check the diff for any of the above; when unsure, leave it out and ask.

## Architecture

- `src/lib/questions.ts`: the whole question "database", string arrays per spiciness level (`family`, `spicy`, `adult`; ~345 entries in total). It ships to the browser (the repo is open source anyway). New questions go into the right level and should start with "Most likely to". Players toggle any combination of levels on the start screen (remembered in `localStorage`, default Family friendly); `questionsFor()` joins the selected ones.
- `src/routes/+page.svelte`: picks questions client-side with a shuffle bag from `src/lib/shuffle.ts` (no repeats until every question was shown). It opens on a start screen (title, how to play, Start button); the prerendered HTML is that screen, and questions are picked in the browser after Start.
- `src/routes/+layout.ts` sets `prerender = true`; `@sveltejs/adapter-static` in `svelte.config.js` writes the site to `build/`. There is no server code; don't add `+server.ts` or server `load` functions.
- `Card.svelte` / `Button.svelte` live alongside the route rather than in `$lib`. Components use Svelte 4-style `export let` props (running on Svelte 5).
- `src/app.html` holds the meta description, Open Graph tags and manifest link. `static/` has the share image (`og-image.png`, 1200×630), app icons and `manifest.webmanifest`. Regenerate the share image if the card design changes.
- Global styles and CSS custom properties (e.g. `--color-orange`) are in `src/routes/styles.css`; fonts come from `@fontsource` packages.
- Deployment: `wrangler.jsonc` serves `build/` as Workers static assets on the custom domain `most-likely-to.ondrejsevcik.com`. Cloudflare Workers Builds (connected in the Cloudflare dashboard) runs `npm run build` + `npx wrangler deploy`. Analytics is server-side only: Cloudflare zone HTTP traffic analytics for `ondrejsevcik.com`, filtered by host. There is no analytics script in the page; don't add one unless asked.
