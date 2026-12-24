# Mobile app

**Goal:** the same three things as the website, on a phone: live prices for 20 stocks, a stock page with a chart, and a watchlist.

**Approach:**

1. Use `packages/shared/src/client` as it is: colours, icons, price and date formats, search, Redux state, the saved watchlist, the data hooks and the chart hook. The app only draws.
2. React Navigation with three bottom tabs, and the stock page in a stack above them, so it covers the tab bar and has a back button.
3. Dummy data, the same as the website. Connecting both apps to the server comes next and replaces it.

**Screens:**

| Screen    | What shows                                                                                                           |
| --------- | -------------------------------------------------------------------------------------------------------------------- |
| Home      | Logo and price status. "Your watchlist" cards that scroll sideways, with "See all". Then the list of all stocks.     |
| Search    | A search box, the number of results, and the matching stocks.                                                        |
| Watchlist | The starred stocks.                                                                                                  |
| Stock     | Back, logo, name and star. A card with the price, change, chart and periods, as tall as fits. A card with the stats. |

- **A stock row:** logo, name, symbol, today's small chart, live price and change. Tapping it opens the stock.
- **Starring** is on the stock page. The watchlist is saved on the phone.
- **Home with an empty watchlist:** the "Your watchlist" part is hidden.

**Chart:** `react-native-livechart`, which is made for React Native and follows Liveline's ideas. Changing the period zooms in or out, using the same joined line as the website. The live price sits next to the dot. Pressing and dragging on the chart shows the time and price at that point.

If it doesn't run on this Expo version or doesn't zoom smoothly, the replacement is agreed with a person first.

**Motion:** the same as the website. The chart zooms, a price that moves flashes green or red, new rows ease in, the period highlight slides, and the star shrinks and springs up when a stock is added. Rows also dim while pressed. All of it respects the phone's Reduce Motion setting.

**While loading:** grey shapes in the same places as the real content. The list rolls slowly upwards, and a band of light moves across the chart.

**What can go wrong:**

- The list or chart doesn't load: a message with a "Try again" button
- Nothing matches a search: the same picture, animation and words as the website, with a button to clear it
- The watchlist is empty: the same picture, animation and words as the website, with a button to all stocks
- A period has no prices: a message in place of the chart
- A logo doesn't load: the first letter of the symbol
- The saved watchlist is broken: start with an empty one
- Large text is turned on: text grows up to a limit, and rows don't break
- A notch or home bar: content stays inside the safe area

**Accessibility:** every row, tab, period and the star has a label for VoiceOver and TalkBack, touch targets are at least 44 points, and a rise or fall has an arrow as well as a colour.

**Not included:** buying and selling, dark mode, landscape, a tablet layout, and pausing the price socket in the background, which comes with the server connection.

**Tests:** the shared logic is already tested. Logic that moves to `packages/shared` gets tests in the same commit. Screens have no automated tests yet, the same as the website. They are checked by hand on a simulator or a phone.

**Done when:**

- [x] It runs on Android
- [x] It runs on iOS
- [x] Only the row whose price changed re-renders
- [x] The watchlist is still there after the app is closed and opened again
- [ ] Every state above has been seen working
- [x] `npm run check` passes

**New packages**, all added with `npx expo install` so they match Expo 58:

| For                 | Packages                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Navigation          | `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-safe-area-context`       |
| Chart               | `react-native-livechart`, and what it needs: `@shopify/react-native-skia`, `react-native-reanimated`, `react-native-worklets`, `react-native-gesture-handler` |
| Small charts, icons | `react-native-svg`                                                                                                                                            |
| Saved watchlist     | `@react-native-async-storage/async-storage`                                                                                                                   |
| Fonts               | `expo-font`, `@expo-google-fonts/figtree`, `@expo-google-fonts/newsreader`                                                                                    |

**Pull requests**, each about 400 lines of code at most: setup, stock list, home, search, watchlist, stock page, then the chart. Navigation and chart packages are added in the pull request that first uses them.
