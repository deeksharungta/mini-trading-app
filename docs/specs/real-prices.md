# Real prices

**Goal:** both apps show real US stock prices while the market is open, and simulated prices the rest of the time, with a label that is always right.

**Approach:**

1. One Alpaca client does all the talking to Alpaca: current prices, price history, market hours and the live trade stream. Every answer is checked with a zod schema.
2. A live `PriceSource` keeps the latest price of each stock in memory, so requests and sockets never wait for Alpaca.
3. A third `PriceSource` chooses between live and simulated. Routes, sockets and both apps stay as they are.
4. Simulated prices start from the last real price, or from the stock's start price in `companies.json` if there has never been one.

| When                                                      | The app shows                                                                |
| --------------------------------------------------------- | ---------------------------------------------------------------------------- |
| The key works, the market is open and trades are arriving | Real prices, "Live from IEX"                                                 |
| No key, a wrong key, or a closed market                   | Simulated prices                                                             |
| The connection to Alpaca drops                            | The last real prices for 30 seconds while it reconnects, then simulated ones |
| Alpaca is back, or the market opens                       | Real prices again                                                            |

**Charts:** history comes from the same place as live prices (IEX), adjusted for stock splits in every period. Every period leaves out the hours when the market is closed: nights, weekends and holidays take no more room than one step of the chart. So 1D is one trading day, 1W is five, and on a Monday morning 1D also shows the end of Friday. The hours come from the prices themselves, so there is no calendar to keep up to date. Simulated prices never stop, so nothing is left out. Each step also has its open, high and low, for the candles.

**Limits:** the free plan allows 200 history calls a minute, 30 stocks and one live connection for each key. One call loads a period for all 20 stocks and is kept for a minute. Market hours are checked once a minute.

**Not included:** trading before the market opens or after it closes, prices from other exchanges, a database.

**What can go wrong:**

- A quiet market: the server sends current prices again every 15 seconds, so the apps don't think the connection is lost
- The same key is used on two computers: Alpaca refuses the second one, which shows simulated prices and keeps trying
- A wrong key: the server logs the error once, without the key, and shows simulated prices
- History fails while live prices work: the chart shows "Try again", never a simulated line
- Bad data from Alpaca: it is ignored, and the last good price stays

**Done when:**

- [ ] Each row in the table, and each failure above, has a test
- [x] No test needs the internet or a key
- [x] With a real key and an open market, both apps show "Live from IEX", and every chart ends at the live price
- [ ] The label and charts change when the market closes, without a reload
- [x] The key never appears in a log or a response

**The newest minutes:** Alpaca's free plan holds back the last 15 minutes of prices from all exchanges together. The charts use IEX only. If a chart's last point is ever old, it joins the live price with a straight line.

**Result:** built as planned, and running on the live server with a real key. Real prices were tested in the app while the market was open. While it is closed, the simulated prices carry on from the last real ones. The boxes left open are partly covered by tests, but not every case is.

**Pull requests:** the Alpaca client and live source first, then choosing between the two.

**New packages:** none. The server now uses `zod` directly, and Node already has a WebSocket client and can read `.env` files.
