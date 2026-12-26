---
name: ship-check
description: Use before and after deploying the website or server.
---

# Ship check

Report each item as pass, fail or not applicable.

## Before

- [ ] Everything is committed and pushed, and `npm run check` passes
- [ ] `npm run build:web` passes
- [ ] Every variable in `.env.example` is set on the host. Compare names only, never print values
- [ ] No `NEXT_PUBLIC_` variable holds a secret
- [ ] The server accepts requests from the live website address
- [ ] The market data key is set on the server only, and the app shows the right price label

## After

- [ ] `/health` responds on the live server
- [ ] The list loads and prices move
- [ ] The source of `/stock/AAPL` has the stock's name, price and title in it
- [ ] `/sitemap.xml` uses the live website's address
- [ ] A stock page opens from its link, and every chart period works
- [ ] A starred stock is still starred after a refresh
- [ ] The app recovers after the network drops
- [ ] The browser console has no errors
- [ ] Starring a stock shows up in PostHog. It can take a few minutes

If something fails, roll back to the last working deployment first, then fix it.
