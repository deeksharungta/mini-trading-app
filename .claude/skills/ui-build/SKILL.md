---
name: ui-build
description: Use when building or changing any screen or component on web or mobile.
---

# UI build

1. Use the colours, type and spacing from the theme. Never write raw values in a component, such as `size-[7px]`.
2. Build every state: loading, empty, error, offline, and long company names. Stop the loading state when a request fails.
3. Show price changes with a sign as well as a colour, so they work for colour-blind people.
4. Use tabular numbers, so prices don't shift as they change.
5. Don't animate what people do all the time, such as opening a stock. Animate a press, a change of state, new rows in a list, or a rare moment such as an empty screen.
6. A press takes up to 150ms and other motion up to 300ms. Only the chart's zoom, its period tabs, the price flash and rare moments take longer. Animate `transform` and `opacity`. Short colour changes are fine too. Respect reduced motion.
7. Use real buttons and links, label icon buttons (such as the star), and keep tap targets at least 44×44.

Rules 5 and 6 come from [Emil Kowalski's animation skills](https://github.com/emilkowalski/skills).

## Before calling it done

- Web: check widths 375, 768 and 1280, in Chrome and Safari, with no sideways scroll.
- Mobile: check a small and a large phone.
- Take a screenshot and list anything that differs from the design.
