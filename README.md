# Mini Trading App

A small trading app for the web and for phones. It has a live list of 20 US stocks, a page for each stock with a chart, and a watchlist.

**Try it:** https://mini-trading-app.vercel.app

The website runs on Vercel and the price server on Railway.

- **Stock list:** names, logos and prices that update live over a socket. You can search it.
- **Stock page:** the live price, the day's high and low, and a chart for 1D, 1W, 1M, 1Y and 5Y.
- **Watchlist:** star a stock and it shows everywhere. It is saved on the device.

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

Press `a` for an Android emulator or `i` for an iPhone simulator.

For a real phone, install [Expo Go](https://expo.dev/go) and use the same Wi-Fi as the computer. Scan the code with Expo Go on Android, or with the Camera app on an iPhone. An iPhone also needs the same Expo account in Expo Go and on the computer (`npx expo login`).

### Real prices (optional)

Without a key the server simulates prices. To see real ones, create a free [Alpaca](https://alpaca.markets) paper account, make an API key, and copy the example settings file:

```bash
cp apps/server/.env.example apps/server/.env
```

Put your key and secret in `apps/server/.env`, then restart the server. Real prices show while the US market is open: 9:30 am to 4:00 pm in New York on trading days, and shorter on a few days such as Christmas Eve.

### Checks

```bash
npm run check
```

This runs formatting, lint, a search for duplicate code, types and tests. The tests need no internet and no key. The same checks run on every pull request.

Vitest tests the server, the shared logic and the website. Jest opens the whole phone app against a small fake server and presses its buttons: prices change, a stock opens, its chart changes period, a failed chart is tried again, and a star is saved.

```bash
npx playwright install chromium
npm run test:browser
```

This opens the website in a real browser, on a computer-sized and a phone-sized screen. It checks that prices move, a stock's chart changes period, and a star is still there after a refresh. The first command is only needed once.

### Is it running?

`/health` on the server says whether prices are live or simulated, when the last real trade arrived, and how many apps are connected.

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

The main ones are here. [docs/decisions.md](docs/decisions.md) explains the bigger ones, with what each one costs.

### Tools

| For            | Choice                    | Why                                                                                                 |
| -------------- | ------------------------- | --------------------------------------------------------------------------------------------------- |
| Website        | Next.js and Tailwind      | Every stock has its own link, and colours, fonts and sizes come from one theme                      |
| Phone app      | Expo and React Navigation | One codebase for iPhone and Android. With so few screens, listing them in code is simple            |
| Website chart  | Liveline                  | Made for live prices: the line moves smoothly with each new price and zooms between periods         |
| Phone chart    | react-native-livechart    | The same kind of chart for phones, because Liveline only runs in a browser                          |
| Live data      | Redux Toolkit             | Live prices, the watchlist and connection status are in one place, and each row reads only its own  |
| Requested data | TanStack Query            | Handles loading, errors and caching for the stock list and price history                            |
| Checking data  | zod                       | TypeScript can't check data that arrives while the app is running                                   |
| Price server   | Fastify                   | Small, easy to test, and has an official socket plugin                                              |
| Real prices    | Alpaca                    | One free account gives live trades over a socket and years of history                               |
| Hosting        | Vercel and Railway        | The website is on Vercel. The server keeps sockets open and prices in memory, so it runs on Railway |

### How it is built

- **Two apps, one shared package.** Next.js for the web and Expo for phones, so each feels right on its platform. Screens are written twice; everything else is shared.
- **A real server instead of mock data in the app.** Live prices need a connection that stays open, and both apps need the same prices.
- **Real prices when available, simulated otherwise.** The app works right after cloning and always shows live updates. A label says which prices you are looking at.
- **Simulated prices behave like real ones.** They come from the server in the same format, change all the time, and every chart ends at the live price.
- **No login, database, buying or selling.** The brief asks for a list, a stock page and a watchlist, so the time went there.

### Design

- **It follows Sarwa's branding,** so it feels like part of the same product.
- **The chart zooms between periods.** It doesn't draw a new line each time. All the periods are joined into one line, and each one shows a part of it.
- **Prices stay readable while they change.** The whole price flashes green or red and fades back. No digit moves on its own, because a price with a missing digit looks like a different price.
- **Nothing jumps while loading.** Grey shapes sit where the content will be. Errors have a "Try again" button, and empty screens suggest what to do next.
- **It uses the space it has.** On a wide screen the list and the stock are side by side. On a small one they are separate pages, and the phone app has tabs for Home, Search and Watchlist.
- **Colour is never the only sign.** A rise or fall also has an arrow. The website works with a keyboard, and both apps respect the reduced motion setting.

## How AI was used

This project was built with Claude Code.

1. **Spec.** Each feature starts with a short spec in [docs/specs](docs/specs).
2. **Build.** Claude follows the rules in [AGENTS.md](AGENTS.md) and the skills in [.claude/skills](.claude/skills).
3. **Check.** `npm run check` runs before every commit, and new tests are proven by breaking the code once.
4. **Break it.** Both apps are filled with difficult data to see what breaks. See [Breaking it on purpose](#breaking-it-on-purpose).
5. **Review.** A [reviewer agent](.claude/agents/reviewer.md) reads the change. It also runs on GitHub for every pull request.
6. **Merge.** A person reads and merges every pull request.

[docs/ai-log.md](docs/ai-log.md) has the prompts, what AI got wrong, and what changed because of it.

**Other tools:** GitHub Actions for checks and reviews, an iPhone simulator, an Android emulator and Expo Go for the phone app.

### Breaking it on purpose

The website and the phone app were tested with data they would rarely get: a $1,234,567.89 price, a price under a cent, very long names, a price that never moves, no stocks at all, and very large text. This follows Emil Kowalski's [break-ui](https://www.ui-skills.com/skills/emilkowalski/break-ui) skill.

**Website:** the longest price ran under the star, and a price of $0.0042 showed as $0.00.

| Before                                                                                   | Now                                                                                  |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| ![Website list before](apps/web/src/app/design/_difficult/pictures/web-list-before.webp) | ![Website list now](apps/web/src/app/design/_difficult/pictures/web-list-after.webp) |

**Phone app, with the largest text:** names were cut to one letter, and symbols broke in two.

| Before                                                                                   | Now                                                                                  |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| ![Phone list before](apps/web/src/app/design/_difficult/pictures/phone-list-before.webp) | ![Phone list now](apps/web/src/app/design/_difficult/pictures/phone-list-after.webp) |

[docs/break-ui.md](docs/break-ui.md) has everything that broke and how it was fixed. The [design page](https://mini-trading-app.vercel.app/design#difficult-data) shows more of it.

## Known limits

- **One server.** Prices are kept in memory. To run many servers, one price service would send prices to all of them through Redis.
- **One exchange.** Alpaca's free plan only has trades from IEX, so a price can be slightly different from other apps. It also allows one live connection for each key.
- **Few real phones were tested.** The phone app ran on one iPhone and one Samsung phone. Most checks were on an iPhone simulator and an Android emulator.
- **The watchlist stays on one device,** because there are no accounts.

## What I'd do next

- **Error tracking.** The server logs its problems, but a crash in someone's browser or phone is not reported anywhere. I would add Sentry to both apps.
- **Tests on a real phone.** The phone app's tests run without a phone, so they can't see the drawn chart, the animations or the vibration. I would add Maestro, which taps through the real app.
- **An alert on `/health`.** If the market is open and the last trade is a few minutes old, someone should be told.

Logos come from [Elbstream](https://elbstream.com).
