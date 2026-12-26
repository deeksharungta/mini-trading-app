# Mini Trading App

A small trading app for the web and for phones. It has a live list of 20 US stocks, a page for each stock with a chart, and a watchlist.

**Try it:** https://mini-trading-app.vercel.app

The website runs on Vercel and the price server on Railway.

![The website: the stock list beside Apple's page, with its live price and chart](apps/web/src/components/design/screens/web.webp)

![The phone app: the stock list, a stock with candles, and the watchlist](apps/web/src/components/design/screens/phone.webp)

- **Stock list:** names, logos and prices that update live over a socket. You can search it.
- **Stock page:** the live price, the day's high and low, and a chart for 1D, 1W, 1M, 1Y and 5Y, as a line or as candles.
- **Watchlist:** star a stock and it shows everywhere. It is saved on the device.

With an Alpaca key, prices are real while the US market is open. The rest of the time, or without a key, they are simulated. The app always says which one you are looking at.

**In this file:** [Run it](#run-it) · [How it works](#how-it-works) · [Everything used](#everything-used) · [Decisions](#decisions) · [How AI was used](#how-ai-was-used) · [What I'd do next](#what-id-do-next)

## Run it

You need Node 24. No account or API key is needed.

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

Put your key and secret in `apps/server/.env`, then restart the server. The same key brings the volume and beta on the stock page. For market cap, P/E ratio and other company numbers, add a free [Finnhub](https://finnhub.io) key to the same file. Anything without a key is left out, never made up. Real prices show while the US market is open: 9:30 am to 4:00 pm in New York on trading days, and shorter on a few days such as Christmas Eve.

### Analytics (optional)

Usage and crashes can go to [PostHog](https://posthog.com). Without a key, nothing is sent. To turn it on, create a project in PostHog's EU region and switch on cookieless tracking in its settings. Then put the project's key in the `.env` file of `apps/web`, `apps/mobile` and `apps/server`. Each has a `.env.example` with the right name for it.

Pages, screens and the events in [`analytics.ts`](packages/shared/src/client/store/analytics.ts) are sent. Names, search text and cookies are not.

### Checks

```bash
npm run check
```

This runs formatting, lint, a search for duplicate code, types and tests. The tests need no internet and no key. The same checks run on GitHub for every pull request and every push to `main`.

Vitest tests the server, the shared logic and the website. Jest opens the whole phone app against a small fake server and presses its buttons: prices change, a stock opens, its chart changes period and switches to candles, a failed chart is tried again, and a star is saved.

```bash
npx playwright install chromium
npm run test:browser
```

This opens the website in a real browser, on a computer-sized and a phone-sized screen. It checks that prices move, a stock's chart changes period and switches to candles, and a star is still there after a refresh. The first command is only needed once.

### Is it running?

`/health` on the server says whether prices are live or simulated, when the last real trade arrived, and how many apps are connected.

## How it works

![Alpaca and Finnhub send data to the server. The server sends live prices over a socket and everything else over REST. The shared package keeps both, and the website and phone app show them.](docs/architecture.excalidraw.png)

- **One price source.** The server reads prices through one interface with a real and a simulated version. Nothing else knows which one is running.
- **Checked at the edges.** Every server answer and socket message is checked with zod before it is used.
- **Lost connections.** The apps keep the last prices, say that they are reconnecting, and recover by themselves. The phone app stops the socket in the background.
- **Only what you see.** A price change re-renders one row, not the whole list.

### Folders

```
apps/
├── web/                  Website: Next.js, Tailwind, Liveline
│   ├── src/app/          Pages
│   ├── src/components/   One folder per feature, plus shared/, ui/ and the design page
│   └── e2e/              Browser tests
├── mobile/               Phone app: Expo, React Native, React Navigation
│   ├── src/components/   One folder per feature, plus shared/ and ui/
│   ├── src/hooks/        Phone-only hooks
│   └── tests/            Screen tests
└── server/               Price server: Fastify
    ├── src/prices/       One interface for prices, with a real and a simulated version
    ├── src/alpaca/       One folder for each data provider
    ├── src/finnhub/
    ├── src/socket/       Sends live prices to the apps
    └── src/stocks/       The stock list and company numbers
packages/
└── shared/               Used by both apps
    ├── src/              Types and checks for everything the server sends
    └── src/client/
        ├── server/       API and socket client
        ├── store/        Redux: live prices, watchlist, recent searches
        ├── hooks/        What the screens call
        ├── lib/          Formats, search and chart maths
        └── theme/        Colours and icons
docs/                     Decisions, the spec for each feature, and how AI was used
.claude/                  AI setup: skills, a reviewer agent and settings
```

A feature gets its own folder. Code two features need moves to `shared/`, and code both apps need moves to `packages/shared`. Features never import from each other. Only the design page does, to show them.

## Everything used

### Both apps

| Tool                                          | What it does here                                                                                         |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| TypeScript                                    | Every app and the server, in strict mode                                                                  |
| npm workspaces                                | Keeps the apps, the server and the shared code in one repo, with no extra tool                            |
| [Redux Toolkit](https://redux-toolkit.js.org) | Live prices, the watchlist, the connection status and the chosen chart. Each row reads only its own price |
| [TanStack Query](https://tanstack.com/query)  | Loading, errors and caching for the stock list and price history                                          |
| [zod](https://zod.dev)                        | Checks what the server sends, because TypeScript can't check data that arrives while the app is running   |
| [PostHog](https://posthog.com)                | Which features people use, and crashes in the apps and the server. Off without a key                      |
| [Heroicons](https://heroicons.com)            | One set of icons, so a star looks the same everywhere                                                     |
| Figtree and Newsreader                        | Free Google fonts: Figtree for text and prices, Newsreader for headings                                   |
| [Elbstream](https://elbstream.com)            | Company logos. If one doesn't load, the first letter of the symbol takes its place                        |

### Website

| Tool                                    | What it does here                                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [Next.js](https://nextjs.org)           | Pages. Every stock has its own link                                                                                |
| [Tailwind CSS](https://tailwindcss.com) | Styles. Colours, fonts and sizes come from one theme                                                               |
| [Liveline](https://benji.org/liveline)  | The chart's line. It is made for live prices: it moves smoothly and zooms between periods. The candles are our own |

### Phone app

| Tool                                                                              | What it does here                                                              |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [Expo](https://expo.dev) and React Native                                         | One codebase for iPhone and Android                                            |
| [React Navigation](https://reactnavigation.org)                                   | The tabs, and swiping back from a stock                                        |
| [react-native-livechart](https://github.com/brandtnewlabs/react-native-livechart) | The same kind of chart as the website, because Liveline only runs in a browser |
| React Native Skia                                                                 | Draws that chart, and our own candles on top of it                             |
| Reanimated and Gesture Handler                                                    | Most animations, and touching the chart to see a price                         |
| React Native SVG                                                                  | The small charts in the list, the icons and the pictures                       |
| Expo GlassEffect                                                                  | The glass bottom bar on iPhones that support it. Other phones get a white one  |
| Expo Haptics                                                                      | A small vibration on every tap, and a firmer one when a stock is starred       |
| Expo SplashScreen                                                                 | The app icon on dark green while the app opens                                 |
| AsyncStorage                                                                      | Saves the watchlist and recent searches on the phone                           |

### Server and hosting

| Tool                             | What it does here                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------------- |
| [Fastify](https://fastify.dev)   | The price server. It is small, easy to test, and has an official socket plugin          |
| [Alpaca](https://alpaca.markets) | Real prices. One free account gives live trades over a socket and years of history      |
| [Finnhub](https://finnhub.io)    | Company numbers such as market cap, P/E ratio and dividend yield                        |
| Railway                          | Runs the server, which has to stay on to keep its sockets open and its prices in memory |
| Vercel                           | Runs the website                                                                        |

### Tests and checks

| Tool                                  | What it does here                                                  |
| ------------------------------------- | ------------------------------------------------------------------ |
| Vitest                                | 241 tests for the server, the shared logic and some of the website |
| Jest and React Native Testing Library | 12 tests that open the whole phone app and press its buttons       |
| Playwright                            | 12 tests in a real browser, each on two screen sizes               |
| ESLint, Prettier and jscpd            | Find mistakes, keep one code style, and stop duplicate code        |
| GitHub Actions                        | Runs all of the above, and the AI review on pull requests          |

## Decisions

[docs/decisions.md](docs/decisions.md) has the reason for each of the bigger ones, and what it costs.

### What else was considered

| Chosen                      | Instead of             | Why                                                                                                       |
| --------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------- |
| Next.js and Expo            | One Expo app for both  | Each feels right on its own platform. The cost is building screens twice                                  |
| React Navigation            | Expo Router            | Simple to follow for a few screens. The cost is that links don't open in the phone app yet                |
| Redux Toolkit               | Zustand                | Part of the stack this app is built for, with one clear place for live data. The cost is more setup       |
| TanStack Query beside Redux | Only one of them       | Requested data needs caching and retries. Live data needs one place that changes many times a minute      |
| Fastify                     | Hono, Express, Next.js | Route testing, logging and types are included. It is separate from Next.js because it has to keep running |
| Railway for the server      | Vercel for everything  | Prices need one process that keeps running                                                                |
| Vitest and Jest             | One test tool          | Vitest needs no setup here, but Expo's test setup is made for Jest                                        |
| npm workspaces              | Turborepo              | Checks are fast enough without its caching                                                                |

### How it is built

- **Two apps, one shared package.** Next.js for the web and Expo for phones, so each feels right on its platform. Screens are written twice; everything else is shared.
- **A real server instead of mock data in the app.** Live prices need a connection that stays open, and both apps need the same prices.
- **Real prices when available, simulated otherwise.** The app works right after cloning and always shows live updates. A label says which prices you are looking at.
- **With real prices, 1D means one trading day,** not the last 24 hours. The charts leave out the hours when the market is closed. Simulated prices never stop, so there 1D is the last 24 hours.
- **Simulated prices behave like real ones.** They come from the server in the same format, change all the time, and every chart ends at the live price.
- **One request for both charts.** Each step of the history has its open, high, low and last price, so switching between line and candles loads nothing new.
- **No login, database, buying or selling.** The brief asks for a list, a stock page and a watchlist, so the time went there.

### Design

- **It follows Sarwa's branding,** so it feels like part of the same product. Charts, profit and loss use a brighter green and red, because the brand's dark green looks nearly black on a thin line.
- **The chart zooms between periods.** It doesn't draw a new line each time. All the periods are joined into one line, and each one shows a part of it.
- **The line comes first, candles are one tap away.** A line is easier to read. Candles also show where the price opened, and how high and low it went. Both charts have the same height and labels, so nothing moves when you switch.
- **Candles zoom too.** Small candles stretch and join into the bigger ones, so a day still looks like part of its week.
- **Prices stay readable while they change.** The whole price flashes green or red and fades back. No digit moves on its own, because a price with a missing digit looks like a different price.
- **Prices come with the page.** The website's server puts the stocks and prices in the page itself, so they show in 0.7 seconds instead of 2.9. Both versions were timed side by side in Chrome, on a slow 4G connection and a processor slowed down four times.
- **Nothing jumps while loading.** Grey shapes sit where the content will be. Errors have a "Try again" button, and empty screens suggest what to do next.
- **The two apps match, but aren't copies.** They share colours, fonts, icons and wording. The website has a card layout, and the phone app is one open white page.
- **It uses the space it has.** On a wide screen the list and the stock are side by side. On a small one they are separate pages, and the phone app has tabs for Home, Search and Watchlist.
- **Colour is never the only sign.** A rise or fall also has an arrow. The website works with a keyboard, and both apps respect the reduced motion setting.

**Tried and changed:**

| First version                               | Now                                  | Why                                                          |
| ------------------------------------------- | ------------------------------------ | ------------------------------------------------------------ |
| Single digits rolled when a price changed   | The whole price flashes              | Halfway through, a rolling price looked like a different one |
| The chart drew a new line for each period   | It zooms                             | A zoom shows that 1D is the end of 1W                        |
| The phone's chart drew itself from the left | It appears at once, with its labels  | Waiting for a drawing to finish felt slow                    |
| Candles faded or slid between periods       | Small candles join into bigger ones  | It flashed, and didn't look like one chart                   |
| The candle button had a grey background     | Only the icon, spaced like a period  | The background made it look selected                         |
| Loading rows rolled like a slot machine     | Still grey rows with a band of light | Calmer to look at while waiting                              |
| Search started with every stock             | It starts with recent searches       | Home already lists every stock                               |

The [design page](https://mini-trading-app.vercel.app/design) shows the other versions, moving, with the apps and designs that inspired them.

## How AI was used

This project was built with Claude Code.

1. **Spec.** Each feature starts with a short spec in [docs/specs](docs/specs).
2. **Build.** Claude follows the rules in [AGENTS.md](AGENTS.md) and the skills in [.claude/skills](.claude/skills).
3. **Check.** `npm run check` runs before every commit, and new tests are proven by breaking the code once.
4. **Break it.** Both apps are filled with difficult data to see what breaks. See [Breaking it on purpose](#breaking-it-on-purpose).
5. **Review.** A [reviewer agent](.claude/agents/reviewer.md) reads the change. It also runs on GitHub for every pull request.
6. **Merge.** Work went through pull requests that a person merged, up to [number 44](https://github.com/deeksharungta/mini-trading-app/pull/44). After that it went straight to `main` in small commits, including the candles, company numbers and PostHog. The same checks ran there, but not the review on GitHub. In a team, everything would go through a pull request.

[docs/ai-log.md](docs/ai-log.md) has the prompts, what AI got wrong, and what changed because of it.

### The setup

| File                                                     | What it does                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------ |
| [AGENTS.md](AGENTS.md)                                   | The main rules. Each app has its own short file too                      |
| [task-spec](.claude/skills/task-spec/SKILL.md)           | Writes a short spec to approve before any code                           |
| [add-feature](.claude/skills/add-feature/SKILL.md)       | Builds a feature for both apps, shared code first                        |
| [ui-build](.claude/skills/ui-build/SKILL.md)             | Rules for any screen: sizes, states and accessibility                    |
| [code-structure](.claude/skills/code-structure/SKILL.md) | Reuse, simple code, folders, comments and file size                      |
| [commit](.claude/skills/commit/SKILL.md)                 | Runs the checks and writes the commit message                            |
| [pull-request](.claude/skills/pull-request/SKILL.md)     | Splits work into small pull requests, and handles their review           |
| [ship-check](.claude/skills/ship-check/SKILL.md)         | What to check before and after going live                                |
| [reviewer](.claude/agents/reviewer.md)                   | An agent that reviews a change without editing it, also on GitHub        |
| [settings.json](.claude/settings.json)                   | Formats every file after an edit, and stops Claude from reading API keys |

### Skills from other people

- [Emil Kowalski's animation skills](https://github.com/emilkowalski/skills), in the order from [AI for UI](https://aiforui.dev/existing-app), helped decide what should move and what should stay still. Some of their changes were undone because the list felt rushed.
- [break-ui](https://www.ui-skills.com/skills/emilkowalski/break-ui) was used to test difficult data.
- [tstack](https://github.com/t3dotgg/tstack) was the starting point for the pull request skill.
- [frontend-design](https://github.com/anthropics/claude-plugins-official) was used for the first design.

**Tested on:** an iPhone simulator, an Android emulator, Expo Go, and two real phones.

### Breaking it on purpose

The website and the phone app were tested with data they would rarely get: a $1,234,567.89 price, a price under a cent, very long names, a price that never moves, no stocks at all, and very large text. This follows Emil Kowalski's [break-ui](https://www.ui-skills.com/skills/emilkowalski/break-ui) skill.

**Website:** the longest price ran under the star, and a price of $0.0042 showed as $0.00.

| Before                                                                                         | Now                                                                                        |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| ![Website list before](apps/web/src/components/design/difficult/pictures/web-list-before.webp) | ![Website list now](apps/web/src/components/design/difficult/pictures/web-list-after.webp) |

**Phone app, with the largest text:** names were cut to one letter, and symbols broke in two.

| Before                                                                                         | Now                                                                                        |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| ![Phone list before](apps/web/src/components/design/difficult/pictures/phone-list-before.webp) | ![Phone list now](apps/web/src/components/design/difficult/pictures/phone-list-after.webp) |

The [design page](https://mini-trading-app.vercel.app/design#difficult-data) shows more of what broke and how it was fixed.

## What I'd do next

- **More than one server.** Prices are kept in memory, so one server runs today. To run several, one price service would send prices to all of them through Redis.
- **Better crash reports.** Crashes on the website and server reach PostHog, but they point at the built code. Uploading source maps would point them at ours. A crash on a phone still has to be tested.
- **Automatic tests on a phone.** I tested the app by hand on an iPhone and a Samsung phone. Its automatic tests run without a phone, so they can't see the drawn chart, the animations or the vibration. I would add Maestro, which taps through the real app.
- **An alert on `/health`.** If the market is open and the last trade is a few minutes old, someone should be told.

Logos come from [Elbstream](https://elbstream.com).
