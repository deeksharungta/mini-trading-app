# Mini Trading App

A small trading app for the web and for phones, with 20 US stocks.

**Try it:** https://mini-trading-app.vercel.app

**Watch the demo:** https://www.loom.com/share/25768c60824f4d628c36931258ecb7ad (3 minutes, the website and the phone app)

![The website: the stock list beside Apple's page, with its live price and chart](apps/web/src/components/design/screens/web.webp)

![The phone app: the stock list, a stock with candles, and the watchlist](apps/web/src/components/design/screens/phone.webp)

- **Stock list:** each stock's name, logo, price, change for the day and a small chart. Prices update live over a socket. You can search by name, by symbol, or by something the company is known for, such as "iphone" for Apple.
- **Stock page:** the price and a chart for 1D, 1W, 1M, 1Y and 5Y, as a line or as candles. Prices are real, from Alpaca, while the US market is open and simulated the rest of the time, and a label always says which one you are looking at. Move along the chart to see the price at any point. Below it are what the company does, its key numbers and its performance.
- **Watchlist:** star a stock and it shows in the watchlist tab, and at the top of the phone's home screen. It is saved on the device, in `localStorage` on the website and AsyncStorage on the phone.
- **Only on the phone:** Home can show just the rising or falling stocks. Search shows your recent searches and the day's biggest moves.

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

Put your key and secret in `apps/server/.env`, then restart the server. The same key brings the volume and beta on the stock page. For the other company numbers, add a free [Finnhub](https://finnhub.io) key to the same file.

### Analytics (optional)

Usage and crashes can go to [PostHog](https://posthog.com). Without a key, nothing is sent. To turn it on, create a project in PostHog's EU region and switch on cookieless tracking and exception autocapture in its settings. Then put the project's key in the `.env` file of `apps/web`, `apps/mobile` and `apps/server`. Each has a `.env.example` with the right name for it.

Pages, screens and the events in [`analytics.ts`](packages/shared/src/client/store/analytics.ts) are sent. Names, search text and cookies are not.

### Checks

```bash
npm run check
```

This runs formatting, lint, a search for duplicate code, types and tests. The tests need no internet and no key. The same checks run on GitHub for every pull request and every push to `main`.

The browser tests have their own command. The first line is only needed once.

```bash
npx playwright install chromium
npm run test:browser
```

The phone and browser tests go through the main steps: prices change, a chart changes period and switches to candles, and a star is saved. The phone app was also tested by hand in Expo Go, and on an iPhone simulator, an Android emulator, an iPhone and a Samsung phone.

### Is it running?

`/health` on the server says whether prices are live or simulated, when the last real trade arrived, and how many apps are connected.

## How it works

![Alpaca and Finnhub send data to the server on Railway. The server sends live prices over a socket and everything else over REST. The shared package keeps both, and the phone app and the website use all of it. The website, on Vercel, also gets the first prices for the page. The apps and the server send usage and crashes to PostHog.](docs/architecture.excalidraw.png)

- **One price source.** The server reads prices through one interface with a real and a simulated version. Nothing else knows which one is running.
- **Lost connections.** The apps keep the last prices, say that they are reconnecting, and recover by themselves. The phone app stops the socket in the background.
- **When a service fails.** If Alpaca stops answering, the server continues with simulated prices from the last real ones, and the label changes. If the company numbers don't load, the price and chart still do.
- **One row at a time.** A price change re-renders its own row, not the whole list.
- **Built to grow.** One request brings the history for every small chart, instead of one for each row. A new stock is one entry in `companies.json`, and a new price provider is one new folder, connected in `index.ts`.
- **Limits on the server.** One address can make 1,000 requests a minute. The socket limits how big a message is, how many it accepts, and how many stocks one app can follow. A slow connection gets no new prices until it has received the last ones.
- **A link for every stock.** Each has its own address, title and description, and a shared link shows a picture. A sitemap lists them for search engines.
- **Usage and crashes.** Both apps and the server send them to PostHog. Seven named events show what people use and where they get stuck: opening a stock and where from, adding or removing a star, changing the period or the chart type, a failed load, and a lost connection.

### Folders

```
apps/
├── web/                      The website: Next.js, Tailwind, Liveline
│   ├── src/app/              Pages and global styles
│   ├── src/components/
│   │   ├── stock-list/       The list, its tabs and its search box
│   │   ├── stock-detail/     The stock page: chart, key numbers and performance
│   │   ├── layout/           The header, the live or simulated label, and the app's setup
│   │   ├── shared/           Used by both features: price, logo and star
│   │   ├── ui/               Used anywhere: buttons, icons, messages, loading shapes
│   │   └── design/           The design page, with the versions that were tried
│   ├── src/hooks/            useChartData, useStarPress, useAddress
│   ├── src/lib/              The first prices, saving in the browser, analytics
│   └── e2e/                  Tests in a real browser
├── mobile/                   The phone app: Expo, React Native, React Navigation
│   ├── src/components/
│   │   ├── home/             The first screen: the stock list and its filters
│   │   ├── stock-detail/     The stock page, with the chart drawn for touch
│   │   ├── search/           Search, recent searches and the day's biggest moves
│   │   ├── watchlist/        Starred stocks, and how they did over each period
│   │   ├── layout/           The header, the bottom bar and the crash screen
│   │   ├── shared/           Used by several screens: rows, price, logo, small charts
│   │   └── ui/               Used anywhere: buttons, text, messages, loading shapes
│   ├── src/hooks/            useZoom, useTouchedCandle, useListSpace, useAnnounce, more
│   ├── src/lib/              Vibration and analytics
│   └── tests/                Tests that open the whole app
└── server/                   The price server: Fastify
    ├── src/prices/           Chooses real or simulated prices, and makes the simulated ones
    ├── src/alpaca/           Asks Alpaca for history, and listens to live trades
    ├── src/finnhub/          Asks Finnhub for company numbers
    ├── src/socket/           Sends price changes to every open app
    └── src/stocks/           The REST routes, their limit, and the company numbers
packages/
└── shared/
    ├── src/                  Types, zod checks and the 20 stocks, for the server too
    └── src/client/           Code for both apps
        ├── server/           Requests, the socket and reconnecting
        ├── store/            Redux slices, and saving lists on the device
        ├── hooks/            useStocks, useQuote, useChart, useStockFacts, useWatched, more
        ├── lib/              Price formats, search and key numbers
        │   └── chart/        Chart maths: zoom, candles and labels
        └── theme/            Colours and icons
docs/                         Decisions, a spec for each feature, and the AI log
.claude/                      AI setup: skills, a reviewer agent and settings
.github/                      Runs the checks and the AI review on GitHub
```

This is a monorepo: the website (Next.js), the phone app (Expo), the server (Fastify) and a shared package are in one repo. Each app builds its own screens. Everything behind them is in `packages/shared`: server requests, the socket, live prices, the watchlist, search and chart maths. The server uses the same package for its types and checks.

## Everything used

### Web and mobile

| Tool                                          | What it does here                                                   |
| --------------------------------------------- | ------------------------------------------------------------------- |
| TypeScript                                    | The language for both apps and the server, in strict mode           |
| npm workspaces                                | Links the apps, the server and the shared package in one install    |
| [Redux Toolkit](https://redux-toolkit.js.org) | State: live prices, watchlist, connection status and chosen chart   |
| [TanStack Query](https://tanstack.com/query)  | Requests and caching: stock list, price history and company numbers |
| [zod](https://zod.dev)                        | Checks server answers and socket messages while the app runs        |
| [PostHog](https://posthog.com)                | Usage and crash reports from the apps and the server                |
| [Heroicons](https://heroicons.com)            | Icons                                                               |
| Figtree and Newsreader                        | Google fonts: Figtree for text and prices, Newsreader for headings  |
| [Elbstream](https://elbstream.com)            | Company logos, with the symbol's first letter as a fallback         |

### Web only

| Tool                                    | What it does here                                  |
| --------------------------------------- | -------------------------------------------------- |
| [Next.js](https://nextjs.org)           | Pages, links and server rendering                  |
| [Tailwind CSS](https://tailwindcss.com) | Styles, from one theme of colours, fonts and sizes |
| [Liveline](https://benji.org/liveline)  | The line chart. The candles are our own code       |

### Mobile only

| Tool                                                                              | What it does here                                    |
| --------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [Expo](https://expo.dev) and React Native                                         | The iPhone and Android app, from one codebase        |
| [React Navigation](https://reactnavigation.org)                                   | Bottom tabs and the stock screen                     |
| [react-native-livechart](https://github.com/brandtnewlabs/react-native-livechart) | The line chart. Liveline only works in a browser     |
| React Native Skia                                                                 | Draws the line chart and our own candles             |
| Reanimated and Gesture Handler                                                    | Animations, and touch on the chart                   |
| React Native SVG                                                                  | Small charts, icons and pictures on empty screens    |
| Expo GlassEffect                                                                  | The glass bottom bar, white on phones without glass  |
| Expo Haptics                                                                      | Vibration on taps and stars                          |
| Expo SplashScreen                                                                 | The opening screen                                   |
| AsyncStorage                                                                      | Saves the watchlist and recent searches on the phone |

### Server and hosting

| Tool                             | What it does here                                                                |
| -------------------------------- | -------------------------------------------------------------------------------- |
| [Fastify](https://fastify.dev)   | The price server, with its official plugins for the socket and the request limit |
| [Alpaca](https://alpaca.markets) | Live trades over a socket, and years of price history                            |
| [Finnhub](https://finnhub.io)    | Market cap, P/E ratio and dividend yield                                         |
| Railway                          | Runs the server                                                                  |
| Vercel                           | Runs the website                                                                 |

### Tests and checks

| Tool                                  | What it does here                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| Vitest                                | 243 tests for the server, the shared logic and some of the website                        |
| Jest and React Native Testing Library | 14 tests. Most open the whole phone app against a small fake server and press its buttons |
| Playwright                            | 12 tests in a real browser, each on a computer-sized and a phone-sized screen             |
| ESLint, Prettier and jscpd            | Lint, formatting and duplicate code                                                       |
| GitHub Actions                        | Runs the checks and the AI review                                                         |

## Decisions

[docs/decisions.md](docs/decisions.md) has the reason for each of the bigger ones, and what it costs.

### What else was considered

| Chosen                        | Instead of                           | Why                                                                                                                                                                                                                                                                                                                   |
| ----------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A website and a phone app     | Only one of them                     | The brief doesn't say web or mobile, and Sarwa has both, so I built both: Next.js for web and Expo for mobile. Prices, the watchlist, search and the chart maths are written once and shared. Only the screens are built twice.                                                                                       |
| React Navigation              | Expo Router                          | It is in Sarwa's tech stack. The screens, the bottom bar and the page animations are all set in one file, screens stay in their feature's folder, and it also works without Expo. Expo Router's main gains are automatic links and web pages, and the website here is Next.js.                                        |
| Redux Toolkit                 | Zustand                              | It is in Sarwa's tech stack. Every change is a named action, such as a stock being starred. Analytics listens to those actions in one file, instead of having code in every screen. The cost: more setup than Zustand.                                                                                                |
| TanStack Query beside Redux   | Only one of them                     | They hold two kinds of data. Price history is requested, and TanStack Query already handles loading, errors, retries and caching. Live prices arrive by themselves every second, with nothing to request, and go into Redux. Both are in Sarwa's tech stack.                                                          |
| Fastify                       | Hono, Express                        | Fastify fits this server better than Express. Logging, route testing and TypeScript types come with it, and Express needs a separate package for each. Hono is made to run on many platforms, such as Cloudflare and Bun. At this scale, with five routes and one socket on a single Node server, that wasn't needed. |
| A separate server, on Railway | Next.js routes on Vercel             | Alpaca allows one live connection per key, so one process has to hold it and send the prices to everyone. Vercel closes a socket when its time limit is reached, five minutes on the free plan. Railway keeps one process running.                                                                                    |
| Vitest and Jest               | One test tool                        | Vitest runs the TypeScript of the server, the shared code and the website with no setup. The phone app needs stand-ins for the native parts of a phone, and Expo's official test setup provides them for Jest.                                                                                                        |
| PostHog                       | Separate tools for usage and crashes | At this size, one tool is enough. It shows what people use and what breaks, on the website, the phone app and the server. On the website it loads after the page, and doesn't slow it down.                                                                                                                           |
| npm workspaces                | Turborepo                            | npm already links the packages and runs the scripts of each one. Turborepo adds caching, which skips work that hasn't changed. All the checks take about a minute on GitHub without it, and it can be added later without moving any files.                                                                           |

### How it is built

- **A real server instead of mock data in the app.** Both apps get the same prices, over a real socket.
- **With real prices, 1D means one trading day,** not the last 24 hours. The charts leave out the hours when the market is closed. With simulated prices, 1D is the last 24 hours.
- **Simulated prices behave like real ones.** With them, the app works right after cloning and when the market is closed. They come from the server in the same format, change all the time, and every chart ends at the live price.
- **One request for both charts.** Each step of the history has its open, high, low and last price. The line and the candles use the same data.
- **How the watchlist is saved.** Starring a stock adds its symbol to a list in Redux, and the list is saved on the device straight away. Only symbols are saved, such as `["AAPL", "MSFT"]`. When the app opens again, it reads the saved list, checks it with zod and puts it back in Redux. A damaged list is ignored, and the watchlist starts empty. Open website tabs update each other. Two devices don't, because there are no accounts.

### Design

- **It follows Sarwa's branding:** their logo, dark green and gold. Charts, profit and loss use a brighter green and red.
- **The line comes first, candles are one tap away.** A line is easier to read. Candles also show the open, high and low. Both charts have the same height and labels.
- **Prices come with the page.** The website's server puts the stocks and prices in the page itself. They show in 0.7 seconds instead of 2.9, timed side by side in Chrome on a slow 4G connection and a processor slowed down four times.
- **Nothing jumps while loading.** Grey shapes sit where the content will be. Errors have a "Try again" button, and empty screens suggest what to do next.
- **The two apps match, but aren't copies.** They share colours, fonts, icons and wording. The website has a card layout, and the phone app is one open white page.
- **It uses the space it has.** On a wide screen the list and the stock are side by side. On a small one they are separate pages, and the phone app has tabs for Home, Search and Watchlist.
- **Colour is never the only sign.** A rise or fall also has an arrow. The website works with a keyboard, and both apps respect the reduced motion setting.

**Tried and changed:**

| First version                               | Now                                                                 | Why                                                          |
| ------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------ |
| Single digits rolled when a price changed   | The whole price flashes green or red                                | Halfway through, a rolling price looked like a different one |
| The chart drew a new line for each period   | It zooms. All the periods are one line, and each shows a part of it | A zoom shows that 1D is the end of 1W                        |
| The phone's chart drew itself from the left | It appears at once, with its labels                                 | Waiting for a drawing to finish felt slow                    |
| Candles faded or slid between periods       | Small candles join into bigger ones                                 | It flashed, and didn't look like one chart                   |
| The candle button had a grey background     | Only the icon, spaced like a period                                 | The background made it look selected                         |
| Loading rows rolled like a slot machine     | They stay still, with a band of light                               | Calmer to look at while waiting                              |
| Search started with every stock             | It starts with recent searches                                      | Home already lists every stock                               |

The [design page](https://mini-trading-app.vercel.app/design) shows the other versions, moving, with the apps and designs that inspired them.

## How AI was used

This project was built with Claude Code.

1. **Spec.** Each feature starts with a short spec in [docs/specs](docs/specs).
2. **Build.** Claude follows the rules in [AGENTS.md](AGENTS.md) and the skills in [.claude/skills](.claude/skills).
3. **Check.** `npm run check` runs before every commit, and new tests are proven by breaking the code once.
4. **Break it.** Both apps are filled with [difficult data](#breaking-it-on-purpose) to see what breaks.
5. **Review.** A [reviewer agent](.claude/agents/reviewer.md) reads the change before it is committed.
6. **Merge.** Every pull request gets the checks, the reviewer agent and a human review before it is merged.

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
| [reviewer](.claude/agents/reviewer.md)                   | An agent that reviews a change without editing it                        |
| [settings.json](.claude/settings.json)                   | Formats every file after an edit, and stops Claude from reading API keys |

### Skills from other people

- [Emil Kowalski's animation skills](https://github.com/emilkowalski/skills), in the order from [AI for UI](https://aiforui.dev/existing-app), helped decide what should move and what should stay still. Some of their changes were undone because the list felt rushed.
- [break-ui](https://www.ui-skills.com/skills/emilkowalski/break-ui), also by Emil Kowalski, has the difficult data to try.
- [tstack](https://github.com/t3dotgg/tstack) was the starting point for the pull request skill.
- [frontend-design](https://github.com/anthropics/claude-plugins-official) was used for the first design.

### Breaking it on purpose

The website and the phone app were tested with data they would rarely get: a $1,234,567.89 price, a price under a cent, very long names, a price that never moves, no stocks at all, and very large text.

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

**For more stocks**

- **More stocks, and search for any US stock.** I will connect search to Alpaca's full list, and people will be able to open and star any stock, not only these 20. This needs Alpaca's paid plan, because the free one gives live prices for 30 stocks at most.
- **Draw only the rows on screen, on the website too.** The phone app already does this. With 20 stocks, it didn't feel important on the website. As the list grows I will add it there, and both apps will load live prices and small charts only for the rows people can see.

**For more people**

- **Sentry.** I will add Sentry for crashes. It shows the exact line of our code that broke, the release it started in, and which screens are slow. PostHog stays for usage.
- **Several servers.** Today one server does everything. I will move prices into their own service, which sends them to every server through Redis.
- **Caching.** The server already keeps price history for a minute, and company numbers for up to a day, in its own memory. I will move that to Redis, where every server can use it, and put a CDN in front so repeated chart requests don't reach the server at all.
- **Opening without internet.** I will save the last prices on the device and show them with the time they are from.

**For a bigger team**

- **A speed limit in the checks.** A pull request should fail if it slows down the website's first load or adds too much JavaScript.
- **Screenshot tests.** Playwright already checks that the website works. I will also use it to check how it looks, by comparing each screen with its last approved picture.
- **Tests on a real phone.** I will add Maestro, which taps through the real app like a person, chart and animations included.
