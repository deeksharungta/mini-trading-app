# Stock data and live prices

**Goal:** both apps can load a list of stocks, get a stock's price history, and receive price changes as they happen.

**Approach:**

1. Zod schemas and types for stocks, history and socket messages go in `packages/shared`, so the server and both apps use the same ones.
2. A `PriceSource` interface with two versions, real (Alpaca) and simulated, for the same 20 stocks, which are listed in `companies.json` in the shared package. The server uses real prices when there is an API key, the market is open and Alpaca is working. Otherwise it simulates, starting from the last real price if there is one.
3. The apps are always told which source is running, and are told again when it changes, so they can update the label and reload the chart.
4. The simulated market is always open, so "1D" is the last 24 hours. History is generated from a fixed seed per stock and always ends at the live price, so the chart, the list and the day's change agree.

| What                                   | Returns                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `GET /stocks`                          | The price source, and each stock's name, exchange, price, previous close, high, low        |
| `GET /stocks/history?period=…`         | The points below for every stock at once, for the small charts in the list                 |
| `GET /stocks/:symbol/history?period=…` | Points for `1D`, `1W`, `1M`, `1Y` or `5Y`: time, price, and the step's open, high and low  |
| `GET /stocks/:symbol/details`          | The company's numbers. See [Company info and numbers](stock-info.md)                       |
| `GET /health`                          | Whether prices are live or simulated, the last real trade, and how many apps are connected |
| Socket `/prices`                       | Live prices for the stocks the app asks for                                                |

On the socket, the app sends the list of symbols it wants and can change it at any time. The server replies with their current prices, then sends one batch every second with only the prices that changed.

**Limits:** one address can ask for stocks, history and company numbers 1,000 times a minute. On the socket: 50 stocks and 4 KB per message, 20 messages in 10 seconds, and a ping every 30 seconds.

**Not included:** login and a database.

**What can go wrong:**

- Unknown stock or period: a clear 404 or 400
- A slow connection: send new prices only after the last ones have arrived, so old prices never queue
- Many people open the same chart: real history is cached for a minute, to stay inside Alpaca's limits
- One visitor asks too often: a 429 that says when to try again, and nobody else notices
- Bad, oversized or too many socket messages: an error or a closed connection, and the server keeps running
- A phone that disappears without disconnecting: found with a regular ping, then cleaned up
- The key is wrong, Alpaca stops or the market closes: switch to simulated prices and change the label
- Reconnecting: the app gets current prices straight away, so nothing on screen is old

**Done when:**

- [x] `GET /stocks` returns all 20 stocks
- [x] Every period returns history that ends at the live price
- [x] The socket sends only the stocks that were asked for
- [x] Real prices are used when available, simulated ones otherwise, and the apps are told about every switch
- [x] Bad requests and messages are refused without a crash
- [x] A visitor who asks too often is refused, and others are not
- [x] Timers stop when nobody is connected and when the server shuts down
- [x] Each of these has a test, and no test needs the internet or an API key

**Public link:** works the same way, with the key set on the host.

**Pull requests:** simulated prices first, then Alpaca, so each one is small enough to review.

**New packages:** `zod`, `@fastify/websocket`, and `@fastify/cors` so the website can call the server. `@fastify/rate-limit` came later, for the limit on requests. `ws` and `@types/ws` are used only by the tests and types.

**Result:** the first pull request has everything except real prices, which came in [the next one](real-prices.md). The reviewer agent found that the day's high could drop a second after rising, and that a switch of source could mislabel prices. Both were fixed before the commit.
