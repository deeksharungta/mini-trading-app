# Decisions

Each entry says what was chosen, why, and what it costs.

## 1. Separate web and mobile apps

Next.js for web and Expo for mobile, instead of one Expo app for both. Each feels right on its own platform, and it matches a React and React Native team. **Cost:** screens are built twice. Everything that isn't a screen is shared.

## 2. One repo with npm workspaces

Both apps and the server share types and logic, so one change updates all of them. npm workspaces need no extra tool. **Cost:** no build caching. Turborepo would be the next step if checks got slow.

## 3. Real prices when available, simulated otherwise

With an Alpaca API key and an open market, prices are real. Without a key, or when the market is closed, the server simulates them, so the app runs right after cloning and always shows live updates. The app says which one it is showing. **Cost:** two price sources to maintain, behind one interface.

## 4. Redux for live data, TanStack Query for requested data

Data we request, such as the stock list and price history, goes in TanStack Query. Data that is pushed to us or set by the user goes in Redux: live prices, the watchlist, connection status, and the chosen period and chart. TanStack Query could hold live prices too, but this keeps all live state in one place. Both are part of the stack this project is built for. **Cost:** two tools, and more setup than a smaller store such as Zustand.

## 5. React Navigation on mobile

It is part of the stack this project is built for, and with about three screens, listing them in code is simple. Expo Router is Expo's default and would also work. **Cost:** links such as `/stock/AAPL` don't open in the phone app yet. They need a small setup, which Expo Router does automatically.

## 6. No buying, selling, login or database

The brief asks for a list, a stock page and a watchlist. The time goes into doing those well. The watchlist is saved on the device. **Cost:** it doesn't sync between devices.

## 7. A separate Fastify server

Live prices need a connection that stays open, and both apps need the same data, so the server is separate from Next.js. Fastify is small and includes route testing, logging and TypeScript types, with an official socket plugin. Hono or Express would also work. **Cost:** one more thing to deploy.

## 8. Liveline for the website's chart

It is made for prices that change live: the line moves smoothly with each new price and zooms between periods. A general chart library would need that built by hand. **Cost:** it is a young library (0.0.7) with few options, so the price bubble on hover is our own.

## 9. react-native-livechart for the phone's chart

Liveline only runs in a browser. This library draws the same kind of moving line on a phone, on the thread that runs animations, so it stays smooth while prices arrive. **Cost:** two chart libraries. What the chart shows is worked out once in the shared package, so they stay in step.

## 10. Alpaca for real prices

One free account gives live trades over a socket and years of history, for all 20 stocks. **Cost:** the free plan only has trades from one exchange, IEX, so a price can be slightly different from other apps. Each key allows one live connection, so only one server can show real prices at a time.

## 11. Vercel for the website, Railway for the server

Vercel is made for Next.js. The price server has to keep running, with its sockets open and prices in memory, so it is one long-running process on Railway. Both update when `main` changes. **Cost:** two places to deploy, and updating the server closes every socket for a moment. The apps reconnect by themselves.

## 12. Vitest for most tests, Jest for the phone app

Vitest runs our TypeScript with no setup, so it tests the server, the shared logic and the website. Expo's own test setup is made for Jest, so the phone app uses that with React Native Testing Library. **Cost:** two test tools. `npm test` runs both, and their tests are written almost the same way. Playwright is a third, for what only a real browser shows, such as a page that arrives with its prices in it.

## 13. Our own candles on both charts

Both libraries can draw candles, but not the way we wanted. Liveline's have fixed colours and can't follow our zoom between periods. The phone's library can only fade from a line to candles. So the libraries draw the line, and we draw the candles on top from the same shared shapes. **Cost:** more code of our own to look after.

## 14. One joined line, so the chart zooms

All five periods are joined into one line, and each period shows a part of it. Changing the period zooms in or out, so it is clear that a day is the end of a week. Candles follow the same idea: small ones join into bigger ones. Drawing a new chart each time would be much simpler. **Cost:** the hardest code in the project. It is in the shared package, so both apps use it and it has tests.

## 15. Open, high and low in the price history

Candles need four prices for each step. They come with the history the apps already load, for real and simulated prices, so switching to candles is instant. A separate request would keep the line's data smaller. **Cost:** bigger answers, and the server has to be updated before the apps, because they refuse history without the new prices.

## 16. Whole prices flash, digits don't roll

A price that changes turns green or red and fades back. Rolling digits looked nicer, but a digit could be missing for a moment, and then the price reads as a different one. **Cost:** a less playful look.

## 17. A brighter green and red than the brand's

Charts are thin lines, and the brand's dark green looked nearly black on them. So charts, profit and loss have their own green and red, and buttons and headings keep the brand's. **Cost:** the green is light for small text, with a contrast of about 3:1. An arrow always shows the direction too.

## 18. Generic pieces, stock pieces, features

`components/ui` holds buttons, messages and icons that know nothing about stocks. `components/shared` holds stock pieces that several features use. Each feature is built from those two, in its own folder. For example, one `Message` shows every error and empty state. A small component used once stays in the file that uses it, because following one screen through ten files is harder than reading one. **Cost:** some files are longer, up to the 150-line limit.

## 19. The first prices come with the page

The website's server asks the price server for the stocks on every visit and sends them inside the page. The browser starts its own requests before its JavaScript has loaded. On a slow phone connection, prices now show after 0.7 seconds instead of 2.9, and search engines can read them. They are never cached, because an old price is worse than a short wait. **Cost:** each visit makes one more request to the price server, or two on a stock's page. After 1.5 seconds the page stops waiting and loads the way it did before.

## 20. Company numbers are extras

They come from one separate request, so a slow or missing service can't hold back the price and the chart. Alpaca has the volume, and the prices to work out beta. The rest, such as market cap, comes from Finnhub. Descriptions are our own words, because the text other services show belongs to them. **Cost:** a second key to look after, and a new stock needs its own description. Finnhub's free plan is for personal use, so a real product would need a paid one.

## 21. One request for every small chart

Each row used to load its own small chart, which was fine for 20 stocks but meant 300 requests for 300 stocks. Now the list asks once and gets the history of every stock. The answer is also saved for each stock's own chart, so opening one shows its line at once. **Cost:** the answer grows with the list, so thousands of stocks would need it in parts.

## 22. Providers of real prices share one interface

`MarketData` lists what the server needs from a provider: market hours, prices, history and live trades. Alpaca is one version of it, so another provider would be one new folder and one line in `index.ts`. **Cost:** none yet with one provider, but the interface is a guess until there is a second one. Volume and beta still come straight from Alpaca, and the "Live from IEX" label has to change with the provider.

## 23. PostHog for usage and crashes

One tool answers both "is this used?" and "did it break?", on the website, phone app and server. The apps send six named events instead of every click, because each one answers a question. Most of them are sent from one listener on Redux, so no component knows about analytics. PostHog saves nothing in the browser, and it loads after the page, so the page shows just as fast. **Cost:** three more packages, and crashes that happen before the website has loaded are missed.
