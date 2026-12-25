# Company info, numbers and news

**Goal:** the stock page tells you what a company does, how it is valued and what is in the news about it.

**Approach:**

1. A longer description, the industry, headquarters and founding year of each company are kept in the shared package.
2. A new address on the server, `/stocks/:symbol/details`, sends the news and the company's numbers. The other addresses and the socket messages stay as they are.
3. News comes from Alpaca, with the key we already use. So does the volume, counted over every US exchange and up to 15 minutes old. Beta is worked out from five years of monthly prices, compared with a fund that follows the 500 largest US companies. Market cap, P/E ratio and dividend yield come from Finnhub, with a second free key.
4. The server loads the news before anyone asks and keeps it for 30 minutes. It keeps volume for 10 minutes and the other numbers for a day, so the free plans' limits are never close.
5. Key numbers stays a two-column grid, with the ten numbers most trading apps show. News is a row of cards that moves sideways, each with the picture its website offers for link previews, headline, website and age. The server looks through up to four pages of news for eight with a picture. If it finds fewer than four, real articles saved from the company's own website fill the row, with their real dates. A tap opens the article.
6. Those pictures can be several megabytes, so the server makes a small copy of each and sends it from `/news-pictures/:id`. It only sends pictures it chose itself, never an address someone asks for.

**Not included:** earnings per share, average volume and exchange, which would make the list long, analyst ratings, a page of all news, reading articles inside the app, and names of chief executives or employee counts, which go out of date.

**What can go wrong:**

- No key, or a service is down: that part is left out, and the rest of the page works. News and numbers are never made up
- News filed under the wrong company, which happens when two share a symbol: a headline that doesn't name the company is left out
- An article without a picture, or a picture that doesn't load: the card shows the company's logo
- A number that doesn't exist, such as the dividend of a company that pays none: it shows "–"
- A link that isn't a web address: the news item is left out

**Done when:**

- [x] Both apps show the company info without any key
- [x] News and numbers can each fail without hiding the other
- [x] No test needs the internet or a key
- [x] The live website shows real news
- [x] The live website shows real numbers
