---
name: ui-build
description: Use when building or changing any screen or component on web or mobile.
---

# UI build

1. Start from what is in `components/ui` and `components/shared`. `code-structure` says where new pieces go.
2. Use the colours, type and spacing from the theme. Never write raw values in a component, such as `size-[7px]`.
3. Build every state: loading, empty, error, offline, and long company names. Stop the loading state when a request fails.
4. Show price changes with an arrow as well as a colour, so they work for colour-blind people.
5. Use tabular numbers, so prices don't shift as they change.
6. Animate `transform` and `opacity`. Short colour changes and the height of a text that opens are fine too. Respect reduced motion.
7. Use real buttons and links, label icon buttons (such as the star), and keep tap targets at least 44×44.

## Before calling it done

- Web: check widths 375, 768 and 1280, in Chrome and Safari, with no sideways scroll.
- Web: open the page's source. The main content should already be in it, not only grey shapes.
- Mobile: check a small and a large phone.
- Take a screenshot and list anything that differs from the design.
