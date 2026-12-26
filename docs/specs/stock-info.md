# Company info and numbers

**Goal:** the stock page tells you what a company does and how it is valued.

**Approach:**

1. A longer description, the industry, headquarters and founding year of each company are kept in the shared package, in the stock's entry in `companies.json`. The description starts shortened, and "Read more" opens the rest. The page scrolls down to show all of it.
2. A new address on the server, `/stocks/:symbol/details`, sends the company's numbers. The other addresses and the socket messages stay as they are.
3. The volume comes from Alpaca, with the key we already use. It is counted over every US exchange, and is at least 16 minutes old, because the free plan holds back the newest trades. Beta is worked out from five years of monthly prices, compared with a fund that follows the 500 largest US companies. Market cap, P/E ratio and dividend yield come from Finnhub, with a second free key.
4. The server keeps volume for 10 minutes and the other numbers for a day, so the free plans' limits are never close.
5. Key numbers shows the ten numbers most trading apps show, in two columns. On a wide screen the website uses five.

**Not included:** earnings per share, average volume and exchange, which would make the list long, news, analyst ratings, and names of chief executives or employee counts, which go out of date.

**What can go wrong:**

- No key, or a service is down: that part is left out, and the rest of the page works. Numbers are never made up
- A number that doesn't exist, such as the dividend of a company that pays none: it shows "–"

**Done when:**

- [x] Both apps show the company info without any key
- [x] Each source can fail without hiding the others
- [x] No test needs the internet or a key
- [x] The live website shows real numbers
