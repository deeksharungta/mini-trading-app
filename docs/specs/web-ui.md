# Website

**Goal:** people can see live prices for 20 stocks, open one to see its chart, and star the ones they follow.

**Approach:**

1. Everything both apps need goes in `packages/shared`, mostly in `src/client`: colours, icons, price and date formats, search, Redux state, saved watchlist and the hooks that load data.
2. The website only draws. Each part is small: a stock list feature, a stock page feature, and a few shared pieces.
3. It was built with dummy data in the server's format first. [Connecting the apps](connect-apps.md) replaced it.

**Screens:**

| Width                                             | What shows                                                                     |
| ------------------------------------------------- | ------------------------------------------------------------------------------ |
| 768px or up, and at least 480px tall              | The list and the stock side by side. `/` opens Apple.                          |
| Anything smaller, including a phone held sideways | One at a time: `/` is the list, `/stock/AAPL` is the stock, with a back button |

- **List:** logo, name, today's small chart (hidden when the list is narrower than 375px), live price, change and a star. With a mouse, the star shows when you point at the row. Search by name, symbol or a word people use for it, such as "google" for Alphabet, and a tab for the watchlist. On a phone, both stay at the top while the list scrolls.
- **Stock:** live price, change over the chosen period, previous close, high and low (not on a phone, where the key numbers show today's high and low), a chart for 1D, 1W, 1M, 1Y and 5Y, and a watchlist button. On a wide screen, the name, price and chart fill five sixths of the height. Pointing at the line shows the price and time there. The period and chart type stay the same on the next stock. Below the chart, the same information as in the phone app: a description that opens with "Read more", the industry, headquarters and founding year, the key numbers, and the change in each period as a green or red percentage.
- **Header:** says whether prices are live or simulated.
- **Design page:** `/design` shows the final design, the choices behind it, and what else was tried. The app does not link to it.

**Motion:** changing the period zooms the chart in or out. A price that moves flashes green or red, the chosen period takes the chart's colour and its highlight slides, and the star shrinks and springs up when a stock is added. At the same time, the stock's logo flies to the Watchlist tab, when that tab is on the screen. Rows and most buttons react while they are pressed. New rows ease into the list, the watchlist and the search results. The stock page appears at once, because people open stocks all the time. Apart from the chart, none of it needs a package.

**How the zoom works:** the chart moves smoothly only if it keeps the same line and changes how much of it is shown. So all the periods are joined into one line. A year drawn with a point for every hour looks thick, so each period has its own level of detail, and the line changes from one to the other bit by bit during the zoom.

**Line or candles:** a button beside the periods switches the chart between a line and candles. It starts as a line, and the choice stays while the app is open. Each candle shows where the price opened and closed, and how high and low it went. There are 60 at most on the website and 40 on the phone, on every period. The newest one moves with the live price. When it switches, each candle folds into its last price while the line fades in, and the other way round. The chart keeps the same height and time, so nothing else moves. Changing the period zooms the candles at the same speed as the line. The shorter period stays part of the longer one: the older days have candles just as small, made from the longer period's own prices, and the whole chart shrinks together. The small candles then stretch and join into the bigger ones. No candle fades. The price and time labels fade out until the zoom ends. Pointing at a candle shows its four prices and dims the others.

**While loading:** grey shapes in the same places as the real content, so nothing jumps when it arrives. A band of light moves across them.

**What can go wrong:**

- The list or chart doesn't load: a message with a "Try again" button. The list also shows a small drawing of the missing rows
- Nothing matches a search: a message with a button to clear it, or to search all stocks when the match isn't in the watchlist
- The watchlist is empty: a small drawing of what to press and a button to browse all stocks
- The server has no stocks: a message in place of the list
- A period has no prices: a message in place of the chart
- A price hasn't moved, or has only one point: a flat line through the middle of the stock's chart
- A name or price is very long: the list cuts the name short, the stock page gives it two lines, and a price always shows in full
- A link to a stock we don't have: "Stock not found", with a link to all stocks
- An address that matches no page: "Page not found", with a link to all stocks
- A part of the page crashes: "Something went wrong" with a "Try again" button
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
- [x] Browser tests open a stock, change the period, switch to candles and star a stock
- [ ] Candles have been seen with real prices

**New packages:** `@reduxjs/toolkit`, `react-redux`, `@tanstack/react-query` and `liveline` for the chart. `posthog-js` came later for [usage and crashes](analytics.md), and `@playwright/test` for the browser tests.
