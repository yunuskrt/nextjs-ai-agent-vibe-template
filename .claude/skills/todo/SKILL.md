---
name: todo
description: Manage the build-phase todo list in context/todo.md - current, spec, remaining, done or list
argument-hint: current|spec [phase-number]|remaining|done|list <phase-number>
---

# Todo Phase Workflow

Tracks progress through the phased build plan.

## Working Files

- `context/todo.md` — the ordered phase checklist (source of truth for progress)
- `context/features/` — per-phase spec files, shaped like `context/current-feature.md`

### File Structure

todo.md is a single flat checklist. Every line looks like:

```text
- [ ] **Phase NN — Title**: short description.
- [ ] 🟡 **Phase NN — Title**: short description. — partially done: <what's left>
```

- `- [ ]` = not started, `- [ ] 🟡` = partially implemented, `- [x]` = complete
- **Never put anything but a space or `x` inside the brackets.** GitHub only renders `[ ]`, `[x]` and `[X]` as checkboxes. Partial state is the 🟡 marker after the box, never `[~]` or `[-]`.
- The 🟡 marker is optionally followed by ` — partially done: ...` at the end of the line. `/todo remaining` keeps both in sync.
- **Line order = build order.** Completed phases sit at the top, in the order they finished; incomplete phases follow.
- **Current phase** = the first `- [ ]` line in the file.
- Phase numbers are two digits: `Phase 01`, `Phase 02`… Split specs add a letter to the spec file name only (`phase-07a-…`), never to the todo line.
- Lines under `## Deferred` are not phases and are ignored by every action.

## Task

Execute the requested action: $ARGUMENTS

| Action      | Description                                                                         |
| ----------- | ----------------------------------------------------------------------------------- |
| `current`   | Report the current phase                                                            |
| `spec [N]`  | Write phase N (default: current) into one or more spec files in `context/features/` |
| `remaining` | List what's still unimplemented in the current phase, refresh its 🟡 marker         |
| `done`      | Mark the current phase complete                                                     |
| `list <N>`  | Promote phase N to be the next phase, reorder the rest                              |

See [actions/](actions/) for detailed instructions.

If no action is provided, explain the available options.