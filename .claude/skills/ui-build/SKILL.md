---
name: ui-build
description: Use when building or changing any screen or component on web or mobile.
---

# UI build

1. Use the colours, type and spacing from the theme. Never write raw values in a component, such as `size-[7px]`.
2. Build every state: loading, empty, error, offline, and long company names. Stop the loading state when a request fails.
3. Show price changes with a sign as well as a colour, so they work for colour-blind people.
4. Use tabular numbers, so prices don't shift as they change.
5. Animate `transform` and `opacity`. Short colour changes are fine too. Respect reduced motion.
6. Use real buttons and links, label icon buttons (such as the star), and keep tap targets at least 44×44.

## Before calling it done

- Web: check widths 375, 768 and 1280, in Chrome and Safari, with no sideways scroll.
- Mobile: check a small and a large phone.
- Take a screenshot and list anything that differs from the design.
