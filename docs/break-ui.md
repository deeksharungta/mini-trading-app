# Breaking the UI on purpose

Real data is tidy: short names, prices with two decimals, charts that move. Bugs hide behind that. So both apps were filled with the worst data they could get, following Emil Kowalski's [break-ui](https://www.ui-skills.com/skills/emilkowalski/break-ui) skill.

A small fake server sent the data. It was only used for this test and isn't in the repo.

## What was tried

- **Prices:** $1,234,567.89, $0.0042, and one that never moves
- **Names:** very long ones, one letter, other alphabets, and HTML tags
- **Lists:** no stocks, one stock and many stocks
- **Charts:** no prices, one price, and a chart that doesn't load
- **Server:** slow, and returning errors
- **Text size:** twice as large on the website, and the largest setting on the phone

## What broke in both apps

| Before                                                     | Now                                            |
| ---------------------------------------------------------- | ---------------------------------------------- |
| A price under a cent showed as $0.00                       | Prices under a dollar have four decimals       |
| Small charts didn't line up from row to row                | The longest price sets the space for every row |
| Large text cut names to one or two letters                 | The small chart gives up its space first       |
| With no stocks, the message was about a search or a filter | "No stocks to show"                            |

## Only on the website

- A price that never moved had an empty chart. It now has a flat line with prices beside it.
- The star covered the end of a very long price.
- Long names pushed the stock page's header onto five lines. They now stop at two.
- With text at twice the size, some pages scrolled sideways and the main price was cut off.
- On a phone, the previous close, high and low were shown twice. The ones at the top are now hidden.

| Before                                                                         | Now                                                                        |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| ![Before](../apps/web/src/app/design/_difficult/pictures/web-list-before.webp) | ![Now](../apps/web/src/app/design/_difficult/pictures/web-list-after.webp) |

| Before                                                                          | Now                                                                         |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| ![Before](../apps/web/src/app/design/_difficult/pictures/web-stock-before.webp) | ![Now](../apps/web/src/app/design/_difficult/pictures/web-stock-after.webp) |

## Only on the phone

- The small price at the top of a stock page ran into the back arrow and the star. The percentage now hides when there is no room.
- "Past month" and long percentages broke onto two lines.
- "Simulated prices" was cut off beside the Watchlist title.

| Before                                                                           | Now                                                                          |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| ![Before](../apps/web/src/app/design/_difficult/pictures/phone-list-before.webp) | ![Now](../apps/web/src/app/design/_difficult/pictures/phone-list-after.webp) |

| Before                                                                            | Now                                                                           |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| ![Before](../apps/web/src/app/design/_difficult/pictures/phone-stock-before.webp) | ![Now](../apps/web/src/app/design/_difficult/pictures/phone-stock-after.webp) |

## What we learned

- **One pass wasn't enough.** The first round on the website fixed what was easy to see. Going through every state at every width found more, such as pages that scrolled sideways.
- **Each app needs its own test.** They share prices and formats, but not layouts. The website was fixed first, and the phone still had its own problems.
- **Decide what gives way first.** In a row, the small chart goes first, then the end of the name. Digits are never cut, because a price with a missing digit looks like a different price.

## Not checked

The website wasn't tested this way in Safari. On Android, only Home and the stock page were.
