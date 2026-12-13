# Spec Action

Turns a phase into one or more ready-to-implement spec files in `context/features/`.
Writes only spec files — never implements the phase, never edits todo.md.

Usage: `/todo spec` (current phase) or `/todo spec <phase-number>`.

## Selecting the phase

1. If a phase number was given, use that line in todo.md
   - Not found → error and show the valid range
   - Already `- [x]` → say it's complete and ask whether to spec it anyway before writing anything
2. If no number was given, use the current phase (first `- [ ]` line)
   - If every line is `- [x]`, report "All phases complete" and stop
3. If the phase line carries a 🟡 marker, run the `/todo remaining` inspection first and scope the specs to what's actually left, noting the already-done parts under Notes

## Deciding one spec or several

Break the phase into concrete deliverables (routes and pages, components, Server Actions or API client methods, `lib/` modules, agent tools, prompt changes, eval cases, schemas, env vars, tests). Split into several specs when any of these hold:

- Deliverables span layers that are separately buildable and verifiable (e.g. data layer + UI)
- A later deliverable only makes sense once an earlier one exists
- More than roughly 8 deliverables, or more than one focused branch/commit of work
- Distinct verification stories — one part is proven by `npm test`, another only in the browser

Keep it as one spec when the deliverables are one coherent unit built and verified together. Prefer fewer specs. Two to four specs is the normal ceiling for a phase — if it looks like more, say so and ask before writing.

Each spec must be independently implementable in order, and each must end in a state where `npm run check` passes.

When a phase splits into three or more specs, also write `phase-<NN>-0-overview.md`: the sequence (a table of spec, what it delivers, whether the app visibly changes), the decisions shared by every spec, and any regression baseline every spec must keep passing.

## File naming

`context/features/phase-<NN>-<kebab-title>.md` for a single spec, e.g. `phase-02-app-shell.md`.
Split specs get a letter suffix in build order: `phase-05a-data-model.md`, `phase-05b-list-page.md`.
If a target file already exists, show what would change and ask before overwriting.

## Spec file structure

**Do not mirror `context/current-feature.md` mechanically.** Shape each spec to what the phase needs:

- **Add sections** when the phase calls for them: `## Open Questions` for decisions to settle before building (each with a recommended answer), `## Out of Scope` when the boundary is easy to cross, `## Contract` for payload shapes, `## States` for a component's or flow's states, `## Verification` when proof needs more than one line, `## References` for files the spec anchors on
- **Remove or merge sections** that would be empty or filler
- **Keep `## Status`, `## Goals` and `## Notes`.** The `/feature` workflow reads and writes them, and deviations are recorded under `## Notes`
- Extra sections go between `## Goals` and `## Notes`

Reference skeleton:

```markdown
# Phase <NN><letter?> — <Title>

## Status

Not Started

## Goals

- <deliverable — concrete file paths, routes, components or actions>
- <one bullet per deliverable, in build order>

## Open Questions

- <question> — Recommended: <answer>. Status: Open

## Notes

- Scope: <what this spec covers; for split specs, what it explicitly does not>
- Depends on: <previous spec or phase, or "none">
- Constraints: <the hard constraints and coding standards that actually bite here>
- Verification: <`npm run check`, what to open in the browser and what to see>

## History
```

- Leave `## History` empty — it is filled when the phase completes
- Goals are deliverables, not narration; name real paths (`src/app/orders/page.tsx`, `src/lib/orders/totals.ts`)
- Carry over the relevant hard constraints from `context/project-overview.md` and the rules from `context/coding-standards.md` that apply; don't restate the whole standard
- **Referencing project files is optional — decide per spec.** Point to an existing file (a context doc section, `@context/design.md`, a screenshot, a source file the phase extends) when it anchors a decision or saves restating detail. Use repo-relative paths, and never add a reference just to have one

## Reporting

Report the files created, one line each with its scope, the intended build order, and any Open Questions the developer must answer before `/feature start`. Remind that implementation starts with `/feature load <spec>`.