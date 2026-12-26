# How AI was used

Built with Claude Code. This log shows how the work was directed, what AI got wrong, and what changed because of it.

## The workflow

1. **Spec:** AI writes a short spec or design, and it is checked and approved before any code.
2. **Build:** shared code first, then server, web and mobile.
3. **Check:** formatting runs after every edit. `npm run check` covers the rest.
4. **Review:** a separate reviewer agent reads the change.
5. **Commit:** small commits, each with its tests.

## The setup

| File                         | What it does                                  |
| ---------------------------- | --------------------------------------------- |
| `AGENTS.md`                  | Main rules, plus one short file per app       |
| `.claude/skills/`            | Seven repeatable tasks, from spec to deploy   |
| `.claude/agents/reviewer.md` | Reviews a change without editing it           |
| `.claude/settings.json`      | Formats after edits and blocks reading `.env` |
| `docs/decisions.md`          | Why things are the way they are               |

## Prompts and corrections

In the order they happened.

### A website and a phone app

> The brief doesn't say web or mobile. Build both: a Next.js website and a React Native app with Expo, using the tools in Sarwa's tech stack.

AI had suggested one Expo app for both. Two apps let each one feel right on its own screen, and everything that isn't a screen lives in a shared package.

### Redux and TanStack Query

> Why do we need Redux? Can TanStack Query do the same thing?

It could, so each one got a clear job. TanStack Query holds data the apps ask for, such as price history. Redux holds what is pushed to them or chosen by the user, such as live prices and the watchlist.

### Real prices, or simulated ones

AI's first server spec moved real prices to "later", although this was already decided.

> Show real prices on the public link whenever they are available. Use simulated prices only when they are not.

The spec now has both price sources, and the server switches between them.

### A second look at the spec before building

> Review the spec once more before building. Check that it covers tests, and look for anything missing.

The second read added limits on socket messages, a rule for slow connections, a one-minute cache for real price history, and tests that never need the internet or an API key. It also split the work into two pull requests: simulated prices first, then real ones.

### Bugs the reviewer agent found in the price server

All 32 tests passed, but the reviewer agent still found problems in code AI had written:

- The day's high could rise, then drop back a second later.
- Simulated prices could be labelled as live while the server switched source.
- Nothing tested that price updates stop when the server shuts down.

All three were fixed, with new tests for the first and last. The price label now comes with the prices, so the two can't get out of step.

### Removing code we didn't need

> AI tends to add unnecessary code. Check everything it wrote and keep it simple, tests included.

A review looking only for unnecessary code made the server about 100 lines shorter. Shared timers, repeated lookups and hard-to-explain price maths became simpler versions, and tests that repeated each other were removed.

### Designing the website before building it

The design went through six versions before any website code.

> Keep Sarwa's branding, add a logo for each stock, and use Liveline for the chart.

The approved version became the website. Why Liveline was chosen is in `docs/decisions.md`.

### Better loading and empty screens

> Add skeleton loaders, and improve the empty screens, including their drawings.

The empty watchlist and "no match" screens were very plain. Each now has a small drawing and a button for the next step. The skeleton loaders have the same layout as the real content, so nothing jumps when it arrives.

### A chart that zooms instead of redrawing

AI's first chart drew a completely new line each time the period changed.

> When I change the period, the chart should zoom in or out. It should not redraw.

Liveline's code showed that it zooms smoothly when the line stays the same and only the visible time changes. So the loaded periods are now joined into one line while the chart zooms. The dummy prices also changed: each period had its own random line, and now they all come from one curve.

### Questioning what was on the screen

> Does the chart need the "Previous close" line? Remove it if it adds nothing.

It didn't. The same price was already shown above the chart, so the line was removed.

The back button and the watchlist button were also improved after feedback like this.

### Bugs the reviewer agent found in the website

Every check passed, but the reviewer agent still found real problems, including:

- When offline, the chart kept loading forever instead of showing an error.
- The stock page crashed when a period had no prices.
- Small price changes lost their plus or minus sign.
- Longer periods cut off the oldest 5% of the chart.

All four were fixed.

### Feature folders moved into components

> Each feature folder should sit directly inside `components`, with no separate `features` folder. Fix the skill that produced this too.

The `code-structure` skill told AI to put each feature in `features/<name>/`, so the website's two features went there. They are now `components/stock-list` and `components/stock-detail`, next to `shared` and `layout`, and the skill says so. The mobile app will use the same layout.

### Sorting the shared package and looking for unused code

> Check that the shared folder is well organised too, and look for code we don't use.

AI had put all 22 client files in one flat folder, with every hook in one file. They are now grouped into `store`, `hooks`, `lib` and `theme`, and the skill names those folders. The search found one leftover image and one type that didn't need to be exported.

### Hard-coded sizes in the website

> I can still see hard-coded sizes like `size-[7px]`. Use sizes from the theme instead.

The `ui-build` skill already banned raw values, but AI had still written them in 17 places. They now come from Tailwind's scale or the theme, and the rule has an example.

### A missing digit looks like a real price

> Improve the empty screens and add animations, the same as our web version.

On the website, a changed digit fades in. Copied to the phone, that left digits blank for a moment while a tab was opening, so $440.99 read as $440.9. Every check passed. It only showed when the screen was recorded and read frame by frame.

> When a price changes, flash the whole price green or red and fade it back, instead of animating single digits.

The first fix kept digits visible while they moved, but on a busy phone one could still go missing. Now the whole price changes colour and no digit moves on its own. `AGENTS.md` has a rule for it.

### A socket Android couldn't close

The tests passed, but the reviewer agent found that Android ignores a request to close a socket that is still connecting. It would open late and stay open next to the new one.

The app now closes it as soon as it opens, and the fake socket in the tests behaves like Android. `apps/mobile/AGENTS.md` has a rule for it.

### Tests that passed without checking the rule

> Review the current changes and the rest of the codebase before we open the pull requests. Check that prices stay correct, lost and slow connections recover, both apps fit small screens, and the tests catch real bugs. Fix everything you find.

Every test passed, but two rules didn't really work: skipping old prices on a slow connection, and keeping the day's high and low all day. Breaking the code on purpose showed that the tests missed both. The first fix for slow connections wasn't enough either: a stalled connection still collected 771 old updates.

Both now work, with tests that fail when the code is broken. `AGENTS.md` has a rule for it.

### Large text checked in only one app

> Check that the review fixes still follow our skills and keep the code simple. Fix anything that doesn't.

The change that made both apps handle large text was only tried on Android. On the website, doubling the text size hid company names and split the big price over two lines.

Now only the text grows, and the spacing stays the same. `apps/web/AGENTS.md` has a rule for it.

### The stock page on an iPhone

> Let's try the app on the iPhone simulator. How would you rate the design and what would make it a 10? The top of the stock page can be better so start there.

It had only been seen on Android. On a large iPhone, the back arrow took a whole row and the bottom third of the page was empty. Now back, logo, name and star share one row, and the chart fills the space.

### Labels that jumped during a zoom

> When I change the period, the chart's labels jump around. Fade the old ones out and the new ones in, show fewer of them, and make the zoom smoother.

The chart libraries can't fade their labels, and they left too many after zooming out. Both apps now draw their own. The first try on the phone crashed the app, because it called a normal function from animation code. `apps/mobile/AGENTS.md` has a rule for it.

### Too much animation

> Use these animation skills to improve the website: remove what isn't needed first, then fix what stays.

Every stock row slid in each time, so deleting one letter in the search moved 8 rows. Opening a stock took 0.38 seconds, and 0.3 of that was animation. Both were changed to appear at once. The list felt flat without it, so its rows ease in again, and only the stock page appears at once.

### A design page to compare ideas

> Create a page with different animations for adding and removing a stock from the watchlist. Keep the current one, so we can compare them.

It worked so well that loading, empty screens, period tabs and the bottom bar were chosen the same way. The page is part of the website, at `/design`.

### Starring a stock

> When I press the star, send the stock's logo to the Watchlist tab.

On the website, the logo now flies to the tab, so it is clear where the stock went.

### Choosing the phone app from real options

> Look at how other trading apps work first. Then make a page with five different designs for the phone app, showing the watchlist tab in each.

Seeing them side by side made the choice easy. The open design, with no boxes or lines, was picked and developed further, and its Search and Watchlist screens came from another version.

### Recent searches

> Search should start empty, and only save a stock after someone searches for it.

The phone's search used to list every stock again. It now shows the last five stocks opened from the results, and the day's biggest moves.

### Haptics

> The phone app has no haptics. Every tap should give feedback.

Every tap is now light, adding a star is firmer, and holding the chart gives a light tap when a price appears.

### A colour that was still in use

> The "In your watchlist" button can look better. Improve how it looks once a stock is starred.

The watchlist button had lost its yellow fill. A cleanup had removed the colour as unused, because the website only uses it by name in its CSS file. The colour is back, and `apps/web/AGENTS.md` has a rule for it.

### Difficult data

> Run the break-ui skill on both apps and fix everything it finds.

The skill fills an app with the worst data it could get. A long price ran under the star, and $0.0042 showed as $0.00. The pictures from before and after are on the design page.

### Candles

> Add a candlestick chart to both apps. The line should morph smoothly into the candles and back.

Candles need the open, high and low prices, which the server didn't send. AI asked before changing the API, and they now come with the price history. Neither chart library could do this morph, so the candles are drawn by our own shared code.

### Candles that didn't look like one chart

> When I change the period, the candles should zoom the way the line does. The shorter period should look like part of the longer one, with no flashing or fading.

AI's first versions passed every check and still looked wrong. One faded between two sets of candles, one slid them in, and one showed two sets on top of each other. A screen recording made that clear. Now the small candles stretch and join into the bigger ones, and nothing fades.

### A chart that changed height

> Keep the labels and the chart's height still when I switch between the line and the candles. Only the chart itself should change.

The line and the candles each worked out their own height, so everything jumped. They now share one. The phone still moved a little, because its chart library adds space while the live dot pulses. That space is now fixed.

### A phone app looking for the wrong server

The Android build finished and installed without an error, but the app said "Not connected". The build had reused code from an earlier test, with the test server's address in it. The code is now bundled again for each release, and `apps/mobile/AGENTS.md` has a rule for it.

### Too many small files

> Refactor the whole repo. Don't split out components that are used only once. Keep generic components separate from the ones built for a feature, so new features can reuse them.

AI had given almost every small piece its own file, so reading one screen meant opening ten. More than 40 files were merged into the ones that use them, and generic pieces moved to `components/ui`. Nothing changed on screen. The `code-structure` skill now says when a component gets its own file.

### Pages that arrived empty

> Make both apps load really fast. Use server rendering and preloading on the website, and cover SEO and other good frontend practices.

The website's server sent grey shapes, and the prices came only after the JavaScript. The old and new versions were built side by side and timed on a slow connection, instead of assuming the change helped.

### Company information and key numbers

> Add a better description and more numbers for each stock. The data has to be correct and come from a proper API.

Volume comes from Alpaca, and market cap, P/E ratio and dividend yield come from Finnhub. The first version showed 14 numbers. After a look at what other trading apps show, it was cut to 10.

### News that was built, then removed

> If the news comes from an API, it has to be the latest. Otherwise, remove it from both apps and the server.

AI added news with pictures to the stock page. Few companies had recent articles with a picture, so the row was often old or half empty. After two hours of fixing it, all of it was removed. The brief never asked for news.

### Numbers saved for the wrong page

The home page logged a React error after someone opened Apple's page. The server had saved Apple's numbers in memory that all visitors share, so it added them to the home page too, and the browser didn't expect them. All the tests had passed. It was found by comparing the old and new versions side by side. Fixed, with a test.

### Company details, in more than 20 versions

> This section looks weird to me. Give me 10 variants on a local page.

The one closest to right was changed a few more times: titles below the values, no lines, and performance as plain coloured numbers. The last version is on the stock page.

### Read more

> Shorten the description, with "Read more" inside the text and "Read less" at the end. Opening it should scroll the page to show all of it.

Both apps do this. On a small screen it then seemed to press itself: Next.js keeps the page you leave, so a description opened once was still open on the next visit. It now closes when you leave the stock, with a test and a rule in `apps/web/AGENTS.md`.

### PostHog, starting with a spec

> Add PostHog to the website, the phone app and the server. First, research how teams use it in production. Then use what you find to write a spec that explains how it would work in each of the three, what it should track, and what it should leave out. We'll decide from the spec before any code is written.

AI's first version loaded PostHog as soon as the page could be used. On a slow connection, the main content then took 3.6 seconds instead of 0.7. PostHog now loads after everything else, and the page is just as fast with it as without.
