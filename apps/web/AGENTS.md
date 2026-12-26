# Web

- Render on the server by default. Add `'use client'` only where live prices or interaction need it.
- Desktop shows the list and the stock side by side. Mobile shows one at a time.
- Every stock has its own link, such as `/stock/AAPL`.
- Everything works with a keyboard and shows a visible focus state.
- Check pages at 200% text size on a phone-sized screen.
- Re-render only the row whose price changed.
- The first stocks, prices and company numbers come with the page, through `first-data.ts`. Show any other saved or loaded data only after the page has hydrated, so the server and browser render the same thing first.
- Next.js keeps the pages you leave, with their state. Reset what shouldn't still be open when someone comes back.
- Don't pass `initialData` to a query. The server shares its saved data between visitors.
- `globals.css` uses the shared `COLORS` by name. Search it before removing a colour, because no check notices a missing one.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
