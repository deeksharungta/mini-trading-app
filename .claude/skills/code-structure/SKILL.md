---
name: code-structure
description: Use whenever writing, editing or reviewing code in this repo. Covers reuse, simplicity, folders, comments and file size.
---

# Code structure

## Reuse

- Search the repo before creating a component, hook, function, type or constant. Extend what exists if it is close.
- Extract anything used twice. Two pieces that differ only by a value or label become one with a parameter.
- Leave code used once where it is. A small component stays in the file that uses it, and gets its own file when something else needs it or when it makes that file hard to read.
- Put small pieces that do the same job in one file, such as both buttons, or a hook for each chart setting. Don't join files only to have fewer: each one should still have a single clear purpose, and two features never share one.
- Build a feature from the generic pieces in `components/ui`. If a new one is needed, it takes its content through props and knows nothing about stocks.
- Show every error and empty state with `Message` from `components/ui`. Pass it the words, the picture and the button, instead of making a component for each one.

## Keep it simple

- Write the plainest version that works. Every line should be easy to explain.
- Don't build for needs we don't have: no unused code, options nobody sets, checks that can't fail, or wrappers that add nothing.
- Keep tests simple too: one behaviour each, easy to read, and no two tests that check the same thing. Test our code, not the library.
- Before finishing, read the change again and remove what isn't needed.

## Folders

- `components/ui/`: generic pieces, such as buttons, messages and icons. They know nothing about stocks
- `components/shared/`: stock pieces used by two or more features, such as a live price or a logo
- `components/<feature>/`: code used by one feature
- `components/layout/`: page shells
- `components/design/`: the website's design page. It may use any feature, but the app never imports from it
- `lib/constants.ts` on the website and `theme.ts` on the phone: addresses, sizes and other fixed values that several files use. Calculations get their own file, next to their tests
- `packages/shared`: code used by both apps, grouped into `server/`, `store/`, `hooks/`, `lib/` and `theme/`. When a folder holds many files about one subject, they get their own folder, like `lib/chart/`. Everything written about a stock is one entry in `companies.json`

Imports go one way: features use `shared/` and `ui/`, `shared/` uses `ui/`, and `ui/` uses neither. Features never import from each other.

Components render. Data fetching and state live in hooks. Calculations are plain functions with tests.

## Prices

Format prices and percentages only with the functions in `packages/shared`.

## Comments

None by default. One line is fine for a reason or a warning that the code can't show. If the name, the type or the next line already says it, leave the comment out. No section banners.

## Size

150 lines per file at most. Split by responsibility, never into "part 1" and "part 2".
