---
name: task-spec
description: Use before building a new feature. Writes a short spec for approval before any code.
---

# Task spec

Skip this for small fixes.

1. Read the code the feature touches.
2. Write `docs/specs/<feature>.md` using the template. Keep it under one page.
3. Stop and wait for approval.
4. If the plan changes while building, update the spec first.
5. When done, tick the list and fill in Result.

```markdown
# <Feature>

**Goal:** what the user can do, in one sentence.

**Approach:** the main steps, and which existing code is reused.

**Not included:** what is left out on purpose.

**What can go wrong:** slow network, lost connection, bad data, empty list.

**Done when:**

- [ ] something you can see or test

**Result:** what was built, and what changed from the plan.
```
