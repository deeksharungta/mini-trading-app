---
name: commit
description: Use when asked to commit. Runs the checks and writes a Conventional Commits message.
---

# Commit

1. Run `npm run check`. If it fails, stop and fix it.
2. Read `git status` and `git diff`. Look for secrets, personal files and unrelated changes.
3. Stage files by name, not with `git add .`.
4. Write the message using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

   ```
   feat(server): stream live prices over a socket
   ```

   - Types: `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `ci`, `chore`
   - Scopes: `web`, `mobile`, `server`, `shared`, or none
   - Say what the change does. Add a body only when the reason isn't obvious.

5. Show the message and wait for approval. Push only when asked.

One change per commit. No AI co-author line: AI use is described in `docs/ai-log.md`.

## Pull requests

- One branch and one pull request per feature, such as `feat/live-prices`.
- Describe what changed, why, and how it was tested. Add a screenshot for UI and link the spec.
- Never merge. A person reads it and merges it.
