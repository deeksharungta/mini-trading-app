---
name: add-feature
description: Use to build a feature that appears in both the web and mobile apps.
---

# Add a feature to both apps

1. **Spec:** use `task-spec` and wait for approval.
2. **Shared:** add types, logic and tests in `packages/shared`.
3. **Server:** add the endpoint, inside the request limit, or the socket message, with tests.
4. **Web:** build the UI with `ui-build` in `components/<feature>/`, then try it in the browser. A new page also needs a title, a description and a line in `sitemap.ts`.
5. **Mobile:** build the same feature in its own folder, with the same shared logic, then try it on a simulator or phone.
6. **Review:** run the `reviewer` agent and fix what it confirms.
7. **Commit:** use `commit`, one commit per step.

If web and mobile need the same logic, move it to `packages/shared` instead of copying it.
