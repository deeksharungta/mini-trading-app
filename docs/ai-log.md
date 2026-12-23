# How AI was used

Built with Claude Code. This log shows how the work was directed, what AI got wrong, and what changed because of it.

## The workflow

1. **Spec:** AI writes a short spec, and it is approved before any code.
2. **Build:** shared code first, then server, web and mobile.
3. **Check:** formatting runs after every edit. `npm run check` covers the rest.
4. **Review:** a separate reviewer agent reads the change.
5. **Commit:** each commit is approved first.

## The setup

| File                         | What it does                                  |
| ---------------------------- | --------------------------------------------- |
| `AGENTS.md`                  | Main rules, plus one short file per app       |
| `.claude/skills/`            | Six repeatable tasks, from spec to deploy     |
| `.claude/agents/reviewer.md` | Reviews a change without editing it           |
| `.claude/settings.json`      | Formats after edits and blocks reading `.env` |
| `docs/decisions.md`          | Why things are the way they are               |

## Prompts and corrections

Entries start after this setup was committed.

### Real prices left out of the spec

AI's first server spec moved real prices to "later", although this was already decided.

> Show real prices on the public link whenever they are available. Use simulated prices only when they are not.

The spec now has both price sources, and the server switches between them.
