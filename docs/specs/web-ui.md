# Website

**Goal:** people can see live prices for 20 stocks, open one to see its chart, and star the ones they follow.

**Approach:**

1. Everything that isn't a screen goes in `packages/shared/src/client`, so the mobile app can use it too: colours, icons, price and date formats, search, Redux state, saved watchlist and the hooks that load data.
2. The website only draws. Each part is small: a stock list feature, a stock page feature, and a few shared pieces.
3. It was built with dummy data in the server's format first. [Connecting the apps](connect-apps.md) replaced it.

**Screens:**

| Width                                             | What shows                                                                     |
| ------------------------------------------------- | ------------------------------------------------------------------------------ |
| 768px or up, and at least 480px tall              | The list and the stock side by side. `/` opens Apple.                          |
| Anything smaller, including a phone held sideways | One at a time: `/` is the list, `/stock/AAPL` is the stock, with a back button |

- **List:** logo, name, today's small chart (hidden when the list is narrower than 375px), live price and change. Search by name, symbol or a word people use for it, such as "google" for Alphabet, and a tab for the watchlist. On a phone, both stay at the top while the list scrolls.
- **Stock:** live price, change over the chosen period, previous close, high and low (on a phone, only in the key numbers), a chart for 1D, 1W, 1M, 1Y and 5Y, and a watchlist button. The chart fills most of the height. Below it, the same information as on the phone: a description, the key numbers, and the change in each period as a green or red percentage.
- **Header:** says whether prices are live or simulated.
- **Design page:** `/design` shows the final design, the choices behind it, and what else was tried. The app does not link to it.

**Motion:** changing the period zooms the chart in or out. A price that moves flashes green or red, the period tabs take the chart's colour and their highlight slides, and the star shrinks and springs up when a stock is added. The stock's logo then flies to the Watchlist tab, when that tab is on the screen. Buttons and rows react while they are pressed. New rows ease into the list, the watchlist and the search results. The stock page appears at once, because people open stocks all the time. Apart from the chart, none of it needs a package.

**How the zoom works:** the chart moves smoothly only if it keeps the same line and changes how much of it is shown. So all the periods are joined into one line. A year drawn with a point for every hour looks thick, so each period has its own level of detail, and the line changes from one to the other bit by bit during the zoom.

**Line or candles:** a button beside the periods switches the chart between a line and candles. It starts as a line, and the choice stays while the app is open. Each candle shows where the price opened and closed, and how high and low it went. There are 60 at most on the website and 40 on the phone, on every period. The newest one moves with the live price. When it switches, each candle folds into its last price while the line fades in, and the other way round. The chart keeps the same height and time, so nothing else moves. Changing the period zooms the candles at the same speed as the line. The shorter period stays part of the longer one: the older days have candles just as small, made from real prices, and the whole chart shrinks together. The small candles then stretch and join into the bigger ones. Nothing fades. Pointing at one shows its four prices and dims the others.

**While loading:** grey shapes in the same places as the real content, so nothing jumps when it arrives. A band of light moves across them.

**What can go wrong:**

- The list or chart doesn't load: a message with a "Try again" button. The list also shows a small drawing of the missing rows
- Nothing matches a search: a message with a button to clear it, or to search all stocks when the match isn't in the watchlist
- The watchlist is empty: a small drawing of what to press and a button to browse all stocks
- The server has no stocks: a message in place of the list
- A period has no prices: a message in place of the chart
- A price hasn't moved, or has only one point: a flat line through the middle of the chart
- A name or price is very long: the list cuts the name short, the stock page gives it two lines, and a price always shows in full
- A link to a stock we don't have: "Stock not found", with a link home
- A logo doesn't load: the first letter of the symbol
- The saved watchlist is broken: start with an empty one

**Accessibility:** works with a keyboard, arrow keys move through the list and Enter opens a stock, a rise or fall has an arrow as well as a colour, the chart has a text summary, and animations respect the reduced motion setting.

**Not included:** buying, selling, and news.

**Done when:**

- [x] It works at 375, 768 and 1280px, in Chrome and Safari
- [x] Only the row whose price changed updates
- [x] The watchlist is still there after a reload
- [x] Every state above has been seen working
- [x] Shared logic has tests
- [x] Stocks and prices are in the page the server sends
- [x] Each stock has its own title and description, and there is a sitemap
- [x] A browser test opens a stock, changes the period, switches to candles and stars it
- [ ] Candles have been seen with real prices

**New packages:** `@reduxjs/toolkit`, `react-redux`, `@tanstack/react-query` and `liveline` for the chart.
