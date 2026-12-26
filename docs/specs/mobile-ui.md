# Mobile app

**Goal:** the same three things as the website, on a phone: live prices for 20 stocks, a stock page with a chart, and a watchlist.

**Approach:**

1. Use `packages/shared/src/client` as it is: colours, icons, price and date formats, search, Redux state, the saved watchlist, the data hooks and the chart hook. The app only draws.
2. React Navigation with three bottom tabs, and the stock page in a stack above them, so it covers the tab bar and has a back button.
3. Dummy data first, the same as the website. [Connecting the apps](connect-apps.md) replaced it.

**Look:** an open white page with Sarwa's branding. Stocks have no boxes, shadows or lines between them: space keeps things apart. Only the search box, the white bottom bar and the chart's price box stand out from the page. Screen titles and the stock's name are in Newsreader, everything else in Figtree, like the website. The price is the largest text on a stock page.

**Screens:**

| Screen    | What shows                                                                                                                                                                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home      | Logo and price status. The watchlist as a row of logos that scrolls sideways. Then all the stocks, with All, Rising and Falling to filter them.                                                                                                  |
| Search    | A search box. Before typing: recent searches as a row of logos, and today's five biggest moves. While typing: the matching stocks.                                                                                                               |
| Watchlist | How many of the starred stocks are up in the chosen period, the periods, then the starred stocks with a wider chart.                                                                                                                             |
| Stock     | Back and star. Logo, name, exchange, price, change, price status, chart, periods and the line or candles button. Then a description with the industry, headquarters and founding year, the key numbers, and a bar for the change in each period. |

- **A stock row:** logo, name, symbol, small chart, live price and change. Tapping it opens the stock. The biggest moves have no chart.
- **Starring** is on the stock page. The watchlist is saved on the phone.
- **Home with an empty watchlist:** the row of logos is hidden.
- **Recent searches:** the last five stocks opened from the search results, newest first, saved on the phone. Hidden until there is one. "Clear" removes them all.
- **The chosen period** is shared by the watchlist and the stock pages. It and the chart type stay the same on the next stock, until the app closes.
- **Key numbers:** see [Company info and numbers](stock-info.md).
- **Description:** a short paragraph on what the company does, written by us and kept in `packages/shared`. About three lines show, and "Read more" opens the rest. A stock without one doesn't show the section.
- **Scrolling a stock page:** once the price is off the screen, a small one shows at the top.

**Bottom bar:** floats over the list, with a pale shape that slides to the chosen tab. The icons are simple shapes with bold lines. The chosen one fills in, or gets thicker lines if it is Search. It is made of Apple's glass on iOS 26 and later. Other phones get the same bar in white.

**Chart:** `react-native-livechart`, which is made for React Native and follows Liveline's ideas. Changing the period zooms in or out, using the same joined line as the website. The live price sits next to the dot, with the other prices down the right side and the times below. Both fade out during a zoom. A label that would touch the live price is hidden. Holding a finger on the chart shows the time and price at that point, and dragging moves it.

**Line or candles:** the same button and the same movement as on the website. Holding a finger on a candle shows its four prices and dims the others, with a light tap for each new candle. The library can only fade between the two, so the candles are drawn on top of it with Skia.

**Motion:** close to the website's. The chart's line and labels appear together, straight away, when a stock opens. The chart zooms between periods, a price that moves flashes green or red, new rows ease in, the period highlight slides, pages slide side by side when the tab changes, and the star shrinks and springs up when a stock is added. Rows also dim while pressed. All of it respects the phone's Reduce Motion setting.

**Haptics:** a light tap on everything that can be pressed, and when holding the chart shows a price. A firmer tap when a stock is added to the watchlist. They follow the phone's own haptics setting.

**While opening:** the app icon's line and dot on Sarwa's dark green, until the fonts are ready.

**While loading:** grey rows in place of a list, and a grey line in place of the chart. A band of light moves across them.

**What can go wrong:**

- The list doesn't load: the website's picture of waiting rows, with a message and a "Try again" button
- The chart doesn't load: a message with a "Try again" button
- One period doesn't load: a dash for its change, and for the past year's high and low
- Nothing matches a search: the same picture, animation and words as the website, with a button to clear it
- The watchlist is empty: the same picture, animation and words as the website, with a button to all stocks
- A period has no prices: a message in place of the chart
- A logo doesn't load: the first letter of the symbol
- The saved watchlist or recent searches are broken: start with an empty one
- The server has no stocks: a message in place of the list, on all three tabs
- No stock is rising or falling: a message that says so
- A screen crashes: "Something went wrong" with a "Try again" button
- A price is very long: the small chart gives up its space first, then the name is cut. A long percentage only cuts the name. Digits are never cut.
- Large text is turned on: text grows up to a limit, and rows don't break. Tab names and the chart's labels stay the same size. A small chart with no room left is hidden.
- A notch or home bar: content stays inside the safe area

**Accessibility:** every row, tab, period and the star has a label for VoiceOver and TalkBack, touch targets are at least 44 points, and a rise or fall has an arrow as well as a colour.

**Not included:** buying and selling, dark mode, landscape, and a tablet layout.

**Tests:** the shared logic is already tested. Logic that moves to `packages/shared` gets tests in the same commit. Jest tests the main journeys in `apps/mobile/tests`. How the screens look is checked by hand on a simulator or a phone.

**Done when:**

- [x] It runs on Android
- [x] It runs on iOS
- [x] Only the row whose price changed re-renders
- [x] The watchlist is still there after the app is closed and opened again
- [ ] Every state above has been seen working
- [x] The glass bar works on iOS, and the white one on Android
- [x] Candles work on iPhone and Android
- [ ] Candles have been seen with real prices
- [x] `npm run check` passes

**New packages**, all added with `npx expo install` so they match Expo 58:

| For                 | Packages                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Navigation          | `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-safe-area-context`       |
| Chart               | `react-native-livechart`, and what it needs: `@shopify/react-native-skia`, `react-native-reanimated`, `react-native-worklets`, `react-native-gesture-handler` |
| Small charts, icons | `react-native-svg`                                                                                                                                            |
| Glass bottom bar    | `expo-glass-effect`                                                                                                                                           |
| Saved lists         | `@react-native-async-storage/async-storage`                                                                                                                   |
| Vibration           | `expo-haptics`                                                                                                                                                |
| Usage and crashes   | `posthog-react-native`, and what it needs: `expo-application`, `expo-device`, `expo-file-system`, `expo-localization`. See [PostHog](analytics.md)            |
| Opening screen      | `expo-splash-screen`                                                                                                                                          |
| Fonts               | `expo-font`, `@expo-google-fonts/figtree`, `@expo-google-fonts/newsreader`                                                                                    |

**Pull requests**, each about 400 lines of code at most: setup, stock list, home, search, watchlist, stock page, then the chart. Navigation and chart packages are added in the pull request that first uses them.
