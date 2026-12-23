---
name: code-structure
description: Use whenever writing, editing or reviewing code in this repo. Covers reuse, simplicity, folders, comments and file size.
---

# Code structure

## Reuse

- Search the repo before creating a component, hook, function, type or constant. Extend what exists if it is close.
- Extract anything used twice. Two pieces that differ only by a value or label become one with a parameter.
- Leave code used once where it is.

## Keep it simple

- Write the plainest version that works. Every line should be easy to explain.
- Don't build for needs we don't have: no unused code, options nobody sets, checks that can't fail, or wrappers that add nothing.
- Keep tests simple too: one behaviour each, easy to read, and no two tests that check the same thing. Test our code, not the library.
- Before finishing, read the change again and remove what isn't needed.

## Folders

- `components/<feature>/`: code used by one feature
- `components/shared/`: UI used by two or more features
- `components/layout/`: page shells
- `packages/shared`: code used by both apps, grouped into `server/`, `store/`, `hooks/`, `lib/` and `theme/`

Features never import from each other, and shared code never imports from a feature.

Components render. Data fetching and state live in hooks. Calculations are plain functions with tests.

## Prices

Format prices and percentages only with the functions in `packages/shared`.

## Comments

None by default. One line is fine when the reason isn't clear from the code. Never restate the code or add section banners.

## Size

150 lines per file at most. Split by responsibility, never into "part 1" and "part 2".
