---
name: feature
description: Manage the current feature workflow - load, start, test, review, manual-test guide, explain or complete
argument-hint: load|start|test|review|manual [run]|explain|complete
---

# Feature Workflow

Manages the full lifecycle of a feature or fix, from spec to merge.

## Working File

@context/current-feature.md

### File Structure

current-feature.md has these sections:

- `# Current Feature` - H1 heading, with the feature name when one is loaded
- `## Status` - Not Started | In Progress | Complete
- `## Goals` - Bullet points of what success looks like
- `## Notes` - Context, constraints, Open Questions and recorded deviations from the spec
- `## History` - Completed features (append only)

## Task

Execute the requested action: $ARGUMENTS

| Action     | Description                                                      |
| ---------- | ---------------------------------------------------------------- |
| `load`     | Load a feature spec or an inline description                     |
| `start`    | Begin implementation, create the branch                          |
| `test`     | Add unit tests for testable logic, run them                      |
| `review`   | Check goals, quality, scope and deviations; run `npm run check`  |
| `manual`   | Write a manual-testing guide; `manual run` follows it            |
| `explain`  | Document what changed and why                                    |
| `complete` | Verify, commit, merge, push, reset                               |

See [actions/](actions/) for detailed instructions.

If no action is provided, explain the available options.