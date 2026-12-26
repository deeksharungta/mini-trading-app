# Mini Trading App

A small trading app: a live stock list, a stock page with a price chart, and a watchlist.

| Folder            | What it is                                                          |
| ----------------- | ------------------------------------------------------------------- |
| `apps/web`        | Next.js website                                                     |
| `apps/mobile`     | Expo / React Native app                                             |
| `apps/server`     | Fastify API and price socket                                        |
| `packages/shared` | The stocks, types, API and socket client, Redux logic, price format |

Each app has its own `AGENTS.md` with the rules for that app. Reasons behind choices are in `docs/decisions.md`.

## Commands

```bash
npm run dev          # server and website
npm run dev:mobile   # mobile app
npm run check        # format, lint, duplicates, types, tests
npm run test:browser # the website in a real browser
```

Run `npm test` before changing anything, so you know what already works.

## Always

- Search for existing code before writing new code.
- Put anything both apps need in `packages/shared`.
- Live prices, the watchlist, recent searches, connection status, and the chosen period and chart live in Redux. The stock list, price history and company numbers live in TanStack Query.
- Add or change a stock only in `packages/shared/src/companies.json`. Alpaca's free plan allows 30.
- Check data from the server at runtime before using it.
- Keep every digit of a price visible while it animates. A price with a missing digit looks like a different price.
- Put tests in the same commit as the code they cover.
- After writing a test, break the code once to check that the test fails.
- Run `npm run check` before saying something is done, and report what failed.

## Ask first

- Adding a dependency
- Changing the API or socket message format
- Adding a feature that isn't in an approved spec
- Committing or pushing

## Never

- Read, print or commit `.env` files or API keys.
- Show simulated prices as real ones.
- Send anything private to PostHog, such as search text. New events go in `analytics.ts`.
- Skip, delete or weaken a test or lint rule to make a check pass.
- Add login, a database, or buying and selling. They are out of scope.

## When AI gets something wrong

Fix it, add one line here or in that app's `AGENTS.md` so it doesn't happen again, and note it in `docs/ai-log.md`.
