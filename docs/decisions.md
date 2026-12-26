# Decisions

Each entry says what was chosen and why. Some also say what it costs.

## 1. A website and a phone app

The brief doesn't say web or mobile, and Sarwa has both, so I built both: the website with Next.js and the phone app with Expo.

## 2. One repo with npm workspaces

Both apps and the server share types and logic, so one change updates all of them. npm already links the packages and runs the scripts of each one. **Cost:** no caching, so every check runs again each time. All of them take about a minute on GitHub. Turborepo would be the next step if that got slow, without moving any files.

## 3. Real prices when available, simulated otherwise

With an Alpaca API key and an open market, prices are real. Without a key, or when the market is closed, the server simulates them, so the app runs right after cloning and always shows live updates. The app says which one it is showing. **Cost:** two price sources to maintain, behind one interface.

## 4. Redux for live data, TanStack Query for requested data

Data we request, such as the stock list and price history, goes in TanStack Query. Data that is pushed to us or set by the user goes in Redux: live prices, the watchlist, connection status, and the chosen period and chart. TanStack Query could hold live prices too, but this keeps all live state in one place. Every change in Redux is a named action, such as a stock being starred, so analytics listens to those actions in one file. Both tools are in Sarwa's tech stack. **Cost:** two tools, and more setup than a smaller store such as Zustand.

## 5. React Navigation on mobile

It is in Sarwa's tech stack, and it suits this app better than Expo Router, which is Expo's default:

- **One file for all navigation.** The screens, the glass bottom bar and the page animations are all set in `navigation.tsx`. Expo Router makes every screen a file in an `app` folder, with its settings in separate layout files.
- **Screens stay with their feature.** The stock page lives in `stock-detail` beside its chart, like on the website.
- **It works without Expo.** If the app ever leaves Expo, the navigation stays the same.

Expo Router's main gains are automatic links and web pages, and the website here is Next.js. **Cost:** links such as `/stock/AAPL` don't open in the phone app yet. They need a small setup.

## 6. No buying, selling, login or database

Nothing in the brief needs an account. Prices are the same for everyone, and the watchlist is a short list of symbols, so a database would only hold that list. Buying and selling needs accounts, a broker and checks on every order, which is a project of its own. The watchlist is saved on the device, in `localStorage` on the website and AsyncStorage on the phone. **Cost:** it doesn't sync between devices.

## 7. A separate Fastify server

Alpaca allows one live connection per key, so one process has to hold it and send the prices to both apps. It also keeps the simulated prices the same for everyone. Fastify fits this server better than Express. Logging, route testing and TypeScript types come with it, and Express needs a separate package for each. Hono is made to run on many platforms, such as Cloudflare and Bun. At this scale, with five routes and one socket on a single Node server, that wasn't needed.

## 8. Liveline for the website's chart

[Liveline](https://github.com/benjitaylor/liveline) is an open-source chart for React by [Benji Taylor](https://benji.org), Head of Design at X. Before that he led design at Base, and founded the company behind the Family wallet.

It is [made for prices that change live](https://benji.org/liveline). It draws on a canvas at 60 frames a second, and the line glides to each new price instead of jumping. It needs nothing besides React. A general chart library would need all of that movement built by hand. The zoom between periods and the candles are our own work on top of it.

## 9. react-native-livechart for the phone's chart

Liveline only runs in a browser. This library draws the same kind of moving line on a phone, on the thread that runs animations, so it stays smooth while prices arrive.

## 10. Alpaca for real prices

One free account gives live trades over a socket and years of history, for all 20 stocks. **Cost:** the free plan only has trades from one exchange, IEX, so a price can be slightly different from other apps. Each key allows one live connection, so only one server can show real prices at a time.

## 11. Vercel for the website, Railway for the server

Vercel is made for Next.js. It can hold a socket open too, but only until its time limit, which is five minutes on the free plan. The price server is one process that has to keep running, with the connection to Alpaca open and the prices in memory, so it is on Railway. Both update when `main` changes. **Cost:** two places to deploy, and updating the server closes every socket for a moment. The apps reconnect by themselves.

## 12. Vitest for most tests, Jest for the phone app

Vitest runs our TypeScript with no setup, so it tests the server, the shared logic and the website. The phone app needs stand-ins for the native parts of a phone. Expo's official test setup provides them for Jest, so the phone app uses that with React Native Testing Library. **Cost:** two test tools. `npm test` runs both, and their tests are written almost the same way. Playwright is a third, for what only a real browser shows, such as a page that arrives with its prices in it.

## 13. Our own candles on both charts

Both libraries can draw candles, but not the way we wanted. Liveline's have fixed colours and can't follow our zoom between periods. The phone's library can only fade from a line to candles. So the libraries draw the line, and we draw the candles on top from the same shared shapes. **Cost:** more code of our own to look after.

## 14. One joined line, so the chart zooms

All five periods are joined into one line, and each period shows a part of it. Changing the period zooms in or out, so it is clear that a day is the end of a week. Candles follow the same idea: small ones join into bigger ones. Drawing a new chart each time would be much simpler. **Cost:** the hardest code in the project. It is in the shared package, so both apps use it and it has tests.

## 15. Open, high and low in the price history

Candles need four prices for each step. They come with the history the apps already load, for real and simulated prices, so switching to candles is instant. A separate request would keep the line's data smaller. **Cost:** bigger answers, and the server has to be updated before the apps, because they refuse history without the new prices.

## 16. Whole prices flash, digits don't roll

A price that changes turns green or red and fades back. Rolling digits looked nicer, but a digit could be missing for a moment, and then the price reads as a different one. **Cost:** a less playful look.

## 17. A brighter green and red than the brand's

Charts are thin lines, and the brand's dark green looked nearly black on them. So charts, profit and loss have their own green and red, and buttons and headings keep the brand's.

## 18. Generic pieces, stock pieces, features

`components/ui` holds buttons, messages and icons that know nothing about stocks. `components/shared` holds stock pieces that several features use. Each feature is built from those two, in its own folder. For example, one `Message` shows every error and empty state. A small component used once stays in the file that uses it, because following one screen through ten files is harder than reading one.

## 19. The first prices come with the page

The website's server asks the price server for the stocks on every visit and sends them inside the page. The browser starts its own requests before its JavaScript has loaded. On a slow phone connection, prices now show after 0.7 seconds instead of 2.9, and search engines can read them. They are never cached, because an old price is worse than a short wait. **Cost:** each visit makes one more request to the price server, or two on a stock's page. After 1.5 seconds the page stops waiting and loads the way it did before.

## 20. Company numbers are extras

They come from one separate request, so a slow or missing service can't hold back the price and the chart. Alpaca has the volume, and the prices to work out beta. The rest, such as market cap, comes from Finnhub. Descriptions are our own words, because the text other services show belongs to them. Everything we write about a stock is one entry in `companies.json`, and the server, search and both apps read it from there.

## 21. One request for every small chart

Each row used to load its own small chart, which was fine for 20 stocks but meant 300 requests for 300 stocks. Now the list asks once and gets the history of every stock. The answer is also saved for each stock's own chart, so opening one shows its line at once. **Cost:** the answer grows with the list, so thousands of stocks would need it in parts.

## 22. Providers of real prices share one interface

`MarketData` lists what the server needs from a provider: market hours, prices, history and live trades. Alpaca is one version of it, so another provider would be one new folder and one line in `index.ts`.

## 23. PostHog for usage and crashes

One tool answers both "is this used?" and "did it break?", on the website, phone app and server. The apps send seven named events instead of every click, because each one answers a question. Together they make funnels in PostHog, which show where people stop between opening the app, opening a stock and starring it. They are sent from one file that listens to Redux and to failed requests, so no component knows about PostHog. PostHog saves nothing in the browser, and it loads after the page, so the page shows just as fast.

## 24. A limit on requests

Nobody needs an account to use the server, so one visitor could keep it busy for everyone. Fastify's official plugin now stops an address after 1,000 requests in a minute, and says when to try again. Opening every stock and period takes about 130. The limit is much higher because the website's own server asks for its visitors, who then share one address. If that server is ever refused, the browser asks for the prices itself.
