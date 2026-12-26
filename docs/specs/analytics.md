# PostHog

**Status:** approved for the website, phone app and server.

**Goal:** we can see which features people use, and hear about crashes on the website, phone app and server without someone telling us.

## How others use it in production

The first three are stories on PostHog's own site, so they show the good side only.

- [Qred Bank](https://posthog.com/customers/qred) uses click tracking, session replay, feature flags and A/B tests. As a bank, it does not send all its customer data: it sends reference IDs and joins the rest in its own database.
- [Supabase](https://www.posthog.com/customers/supabase) sends events from its server and uses funnels, retention and A/B tests.
- [ElevenLabs](https://www.posthog.com/customers/elevenlabs) releases features behind flags, then watches conversion, retention and replays.
- PostHog's [best practices](https://posthog.com/docs/product-analytics/best-practices): fixed event names, counts that must be exact sent from the server, and your own address in front of PostHog, because ad blockers often block theirs.

What we take from this: a short list of named events, nothing private, and errors from every app. Flags, replay and A/B tests help when there are many users and new features to release, which we don't have.

## Approach

**Shared package**

1. The event names and their types live in one file, so both apps send the same thing.
2. `AppProvider` takes an optional `analytics` object, the same way it takes `storage` today. The shared code never imports PostHog, so changing the tool later doesn't touch it.
3. Stars, periods and chart type already go through Redux, so one listener there sends them for both apps. No component changes for these.
4. `stock:open` says where the stock was opened from: the list, search, recent searches, biggest moves or the watchlist.
5. `load:fail` is sent once for each thing that fails before it has anything to show. A failed refresh keeps the old data on screen, and is not sent.

| Event                    | Sent with                  | Question it answers            |
| ------------------------ | -------------------------- | ------------------------------ |
| page or screen view      | page                       | Do people go past the list?    |
| `watchlist:stock_add`    | symbol, watchlist size     | Is the watchlist used?         |
| `watchlist:stock_remove` | symbol, watchlist size     | Do people clean it up?         |
| `chart:period_select`    | period                     | Which periods matter?          |
| `chart:type_select`      | line or candles            | Are candles worth keeping?     |
| `stock:open`             | symbol, where from         | How do people find a stock?    |
| `load:fail`              | stocks, history or details | Do people see loading errors?  |
| `prices:connection_lose` | nothing                    | How often do live prices drop? |

**Website:** `posthog-js`

1. Loads after the page, using the small version of the package, so the page still opens fast.
2. Page views and crashes are automatic. `error.tsx` and the crash guard also report what they catch.
3. Requests go through our own address, with a rewrite in `next.config.ts`.
4. No cookies: `cookieless_mode: 'always'`. PostHog says this needs no cookie banner.

**Phone app:** `posthog-react-native`

1. Also needs four Expo packages: file-system, application, device and localization. Both phones need a new build.
2. Screen views are sent by hand, because PostHog's automatic ones only work up to React Navigation 6 and we use 7.
3. JavaScript crashes only. Crashes in native code need another plugin. A crash outside a screen, such as in a timer, is only sent when exception autocapture is on in PostHog's settings.

**Server:** `posthog-node`

1. Sends errors from routes and the price socket, plus one event when prices switch between real and simulated. There is no ready-made Fastify plugin in their docs, so it is one small `onError` hook.
2. Sends what is left before the server stops.
3. Never sends each price change. That would be thousands of events an hour that tell us nothing.

**Dashboard:** in PostHog, one page called "How people use the app". It has a funnel for the website and one for the phone app, from opening it to opening a stock to starring it. It also shows people each day, who comes back to the phone app, how people find a stock, the stocks opened and starred most, chart periods and types, and problems. The website has no chart of who comes back, because it saves nothing that could recognise someone the next day.

**Key:** one project key, set as an environment variable in each app. Without it nothing is sent, so development and tests stay silent. This key can only send events, so it is fine that visitors can see it. The project is hosted in the EU.

**Cost:** [free](https://posthog.com/pricing) up to 1 million events and 100,000 errors a month, with no card.

## Not included

- **Session replay.** It is heavy, and a trading screen is private.
- **Tracking every click.** It is noise. Named events answer our questions.
- **Feature flags and A/B tests.** Nothing to roll out yet.
- **Search text, names, emails or accounts.**
- **Readable stack traces.** They need source maps, uploaded with a secret key in the build. Sentry is [the next step](../../README.md#what-id-do-next) for this.

## What can go wrong

- PostHog is down or blocked: the app works the same, and events are dropped
- The website gets slower: PostHog loads after the page. Measured on a slow connection, the page shows just as fast with it as without
- The same crash is sent again and again: PostHog's limit on repeated errors stays on
- One free project holds test and real data: only the live apps get a key

## Done when

- [x] Events from the website and both phones show up in PostHog
- [x] A test crash from the website and from the server shows up
- [x] A test crash on a screen shows up from both phones
- [x] A test crash outside a screen shows up from both phones, including one that closes the app
- [x] Without a key, no app sends anything
- [x] The website sets no PostHog cookie, and opens as fast as before
- [x] The dashboard shows where people stop, on the website and the phone app
- [x] `stock:open` shows up from the live website and both phones, and `load:fail` from the live website
- [x] Tests cover the event list without using the internet
- [x] The README lists PostHog and says what is sent

## Result

Built for the website, phone app and server. On the live website and on two real phones, screens, stars and chart periods reach PostHog in about three minutes. Test crashes from the website, the server and both phones arrive too. When a crash closes the phone app, the report is sent the next time it opens. One change from the plan: the website loads PostHog after the page instead of in `instrumentation-client.ts`, because loading it first held the page back.
