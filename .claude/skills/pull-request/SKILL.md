---
name: pull-request
description: Use when planning how to split work into pull requests, opening one, or handling its checks and review.
---

# Pull request

## Size

- One pull request does one thing, and a person can read it in one sitting.
- Aim for up to 400 changed lines of code. Lockfiles, sample data and docs don't count.
- Plan the split in the spec, before writing code. Shared code goes first, then one screen at a time.
- If it grows too big, stop and say so. Suggest where to split it.
- Moves and renames get their own commit, so real changes are easy to see.

## Open it

1. Check that there isn't already a pull request for this branch.
2. Read the whole diff against `main`. Remove anything that doesn't belong.
3. Write the title like a commit message, and say what gets better, not how: "fix(web): let people scroll past the chart on phones", not "stop touchmove events".
4. Start the description with the problem, then the solution. Don't list files.
5. Show that each change works: a bug before and after its fix, a test, or a screenshot. Say what wasn't tested, and link the spec.
6. Check the text and screenshots for secrets and private details.
7. Show the title and description, and wait for approval.

## Get it ready

1. Look only at checks and comments made after the latest push.
2. Confirm each review comment in the code before changing anything. If it is wrong, say why.
3. Fix what is real, with a test where one makes sense.
4. Review again only if the code changed, three rounds at most. Small suggestions can wait.
5. If `main` has moved, rebase, run every check again and confirm the change still fits. A clean rebase doesn't prove that. When asked to push, use `--force-with-lease`, and only on this branch.
6. Say when it is ready: checks pass, comments are answered, and it is up to date with `main`.

Never merge. A person reads it and merges it with "Rebase and merge", so every commit stays in the history.
