# How AI was used

Built with Claude Code. This log shows how the work was directed, what AI got wrong, and what changed because of it.

## The workflow

1. **Spec:** AI writes a short spec or design, and it is checked and approved before any code.
2. **Build:** shared code first, then server, web and mobile.
3. **Check:** formatting runs after every edit. `npm run check` covers the rest.
4. **Review:** a separate reviewer agent reads the change.
5. **Commit:** each commit is approved first.

## The setup

| File                         | What it does                                  |
| ---------------------------- | --------------------------------------------- |
| `AGENTS.md`                  | Main rules, plus one short file per app       |
| `.claude/skills/`            | Seven repeatable tasks, from spec to deploy   |
| `.claude/agents/reviewer.md` | Reviews a change without editing it           |
| `.claude/settings.json`      | Formats after edits and blocks reading `.env` |
| `docs/decisions.md`          | Why things are the way they are               |

## Prompts and corrections

### Real prices left out of the spec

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

### A bug only the browser showed

The saved watchlist loaded before the page was ready, so the browser's first render didn't match the server's and React reported an error. No test caught it. Saved data now waits until the page is ready, and `apps/web/AGENTS.md` has a rule for it.

### Better loading and empty screens

> Add skeleton loaders, and make the empty states better, including the drawing.

The empty watchlist and "no match" screens were very plain. Each now has a small drawing and a button for the next step. The skeleton loaders have the same layout as the real content, so nothing jumps when it arrives.

### A chart that zooms instead of redrawing

AI's first chart drew a completely new line each time the period changed.

> When I change the period, the chart should zoom in or out. It should not redraw.

Liveline's code showed that it zooms smoothly when the line stays the same and only the visible time changes. So the loaded periods are now joined into one line while the chart zooms. The dummy prices also changed: each period had its own random line, and now they all come from one curve.

### Questioning what was on the screen

> Is the "Previous close" line on the chart needed?

It wasn't. The same price was already shown above the chart, so the line was removed.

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

> What about the shared folder? Search for unused code too.

AI had put all 22 client files in one flat folder, with every hook in one file. They are now grouped into `store`, `hooks`, `lib` and `theme`, and the skill names those folders. The search found one leftover image and one type that didn't need to be exported.

### Hard-coded sizes in the website

> We don't accept hard-coded sizes like `size-[7px]`, right?

Right. The `ui-build` skill already banned raw values, but AI had still written them in 17 places. They now come from Tailwind's scale or the theme, and the rule has an example.

### A second review of the website

> Review the code once more.

All 53 tests passed, but the reviewer agent still found smaller problems, including:

- When a chart failed to load, its loading shape kept moving, in the list and under the price.
- On a phone, swiping up or down on the chart didn't scroll the page.
- The tab said "Watchlist 0" until the stocks had loaded.
- A star added before the saved watchlist had loaded was lost.

All four were fixed. The rule for the live and simulated labels is now a plain function with tests, and the `ui-build` skill says to stop the loading state when a request fails.

### First mobile screens

> The mobile spec looks good. Build it in small pull requests, one part at a time.

Every check passed, but the reviewer agent still found real problems, including:

- The logo credit link was too small to tap easily.
- The end of the list sat under the phone's system bar.
- The loading screen was shorter than the real list, so rows jumped when prices arrived.

All three were fixed. The work had also grown to about 500 lines, so it was split into two pull requests.

### A missing digit looks like a real price

> Improve the empty screens and add animations, the same as our web version.

On the website, a changed digit fades in. Copied to the phone, that left digits blank for a moment while a tab was opening, so $440.99 read as $440.9. Every check passed. It only showed when the screen was recorded and read frame by frame.

> When a price changes, flash the whole price green or red and fade it back, instead of animating single digits.

The first fix kept digits visible while they moved, but on a busy phone one could still go missing. Now the whole price changes colour and no digit moves on its own. `AGENTS.md` has a rule for it.

### A socket Android couldn't close

The tests passed, but the reviewer agent found that Android ignores a request to close a socket that is still connecting. It would open late and stay open next to the new one.

The app now closes it as soon as it opens, and the fake socket in the tests behaves like Android. `apps/mobile/AGENTS.md` has a rule for it.

### Testing an old copy of the app

A check of the production build looked fine, but its prices didn't match the server's. Expo Go had reused a saved copy from before the change.

The check was run again with the new code, and `apps/mobile/AGENTS.md` has a rule for it.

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

### A colour that was still in use

> This state can look better.

The watchlist button had lost its yellow fill. A cleanup had removed the colour as unused, because the website only uses it by name in its CSS file. The colour is back, and `apps/web/AGENTS.md` has a rule for it.
