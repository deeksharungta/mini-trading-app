# Mini Trading App

A small trading app for the web and for phones. It has a live list of 20 US stocks, a page for each stock with a chart, and a watchlist.

**Try it:** https://mini-trading-app.vercel.app

The website runs on Vercel and the price server on Railway.

- **Stock list:** names, logos and prices that update live over a socket. You can search it.
- **Stock page:** the live price, the day's high and low, and a chart for 1D, 1W, 1M, 1Y and 5Y.
- **Watchlist:** star a stock anywhere and it shows everywhere. It is saved on the device.

With an Alpaca key, prices are real while the US market is open. The rest of the time, or without a key, they are simulated. The app always says which one you are looking at.

## Run it

You need Node 22.13 or newer. No account or API key is needed.

```bash
npm install
npm run dev
```

Open http://localhost:3000. This starts the price server on port 4000 and the website on port 3000.

**On a phone:** keep `npm run dev` running and start the phone app in a second terminal.

```bash
npm run dev:mobile
```

Scan the code with [Expo Go](https://expo.dev/go). The phone and the computer must be on the same Wi-Fi. For an Android emulator, press `a` instead.

### Real prices (optional)

Without a key the server simulates prices. To see real ones, create a free [Alpaca](https://alpaca.markets) paper account, make an API key, and put it in the server's `.env`:

```bash
cp apps/server/.env.example apps/server/.env
```

Restart the server. Real prices show while the US market is open: 9:30 am to 4:00 pm in New York on trading days, and shorter on a few days such as Christmas Eve.

### Checks

```bash
npm run check
```

This runs formatting, lint, a search for duplicate code, types and tests. The tests need no internet and no key. The same checks run on every pull request.

## How it works

```
Alpaca (real prices) ──┐
                       ├── server ── REST: stock list and chart history ──┬── website
Simulated prices ──────┘         └── socket: live prices ─────────────────┴── phone app
```

| Folder            | What it is                                                      |
| ----------------- | --------------------------------------------------------------- |
| `apps/web`        | Website: Next.js, Tailwind, Liveline                            |
| `apps/mobile`     | Phone app: Expo, React Native, React Navigation                 |
| `apps/server`     | Price server: Fastify                                           |
| `packages/shared` | Used by both apps: types, API and socket client, Redux, formats |
| `docs`            | Decisions, the spec for each feature, and how AI was used       |
| `.claude`         | AI setup: skills, a reviewer agent and settings                 |

- **One price source.** The server reads prices through one interface with a real and a simulated version. Nothing else knows which one is running.
- **Checked at the edges.** Every server answer and socket message is checked with zod before it is used.
- **Lost connections.** The apps keep the last prices, say that they are reconnecting, and recover by themselves. The phone app stops the socket in the background.
- **Only what you see.** A price change re-renders one row, not the whole list.

## Decisions

The main ones are here. [docs/decisions.md](docs/decisions.md) has all of them, with what each one costs.

- **Two apps, one shared package.** Next.js for the web and Expo for phones, so each feels right on its platform. Screens are written twice; everything else is shared.
- **A real server instead of mock data in the app.** Live prices need a connection that stays open, and both apps need the same prices.
- **Simulated prices behave like real ones.** They come from the server in the same format, change all the time, and every chart ends at the live price.
- **Redux for live data, TanStack Query for requested data.** Live prices, the watchlist and connection status are in Redux. The stock list and history are in TanStack Query.
- **No login, database, buying or selling.** The brief asks for a list, a stock page and a watchlist, so the time went there.

## How AI was used

This project was built with Claude Code.

1. **Spec.** Each feature starts with a short spec in [docs/specs](docs/specs).
2. **Build.** Claude follows the rules in [AGENTS.md](AGENTS.md) and the skills in [.claude/skills](.claude/skills).
3. **Check.** `npm run check` runs before every commit, and new tests are proven by breaking the code once.
4. **Review.** A [reviewer agent](.claude/agents/reviewer.md) reads the change. It also runs on GitHub for every pull request.
5. **Merge.** A person reads and merges every pull request.

[docs/ai-log.md](docs/ai-log.md) has the prompts, what AI got wrong, and what changed because of it.

**Other tools:** GitHub Actions for checks and reviews, an Android emulator and Expo Go for the phone app.

## Known limits

- **One server.** Prices are kept in memory. To run many servers, one price service would send prices to all of them through Redis.
- **One exchange.** Alpaca's free plan only has trades from IEX, so a price can be slightly different from other apps. It also allows one live connection for each key.
- **iPhone is not tested.** The phone app was checked on an Android emulator only.
- **The watchlist stays on one device,** because there are no accounts.

Logos come from [Elbstream](https://elbstream.com).
