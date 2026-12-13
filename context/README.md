# Context

The context files that `CLAUDE.md` in the repo root points at. The files under "Loaded on startup" are @-imported by `CLAUDE.md`, so they are in Claude's context on every turn, along with `AGENTS.md`. Everything else is read on demand: by `/feature` and `/todo`, or when a spec references it.

Loaded on startup:

- `project-overview.md` - The project spec: purpose, users, features, routes, data, stack, constraints, open questions
- `coding-standards.md` - Code conventions for this repo: TypeScript, React, Next.js, styling, data layer, testing, plus the project's stack and rules
- `ai-interaction.md` - How to work with the AI: workflow, branches, commits, Specs Track Reality, when to stop and ask
- `current-feature.md` - The feature or fix being worked on now, plus the history of completed ones

Read on demand:

- `todo.md` - Ordered build phases, used by `/todo`. Never loaded on startup
- `features/` - Phase specs written by `/todo spec`, named `phase-<NN>-<kebab-title>.md` (split specs add a letter: `phase-07a-…`)
- `fixes/` - Fix specs for changes outside the `todo.md` phases, shaped like `features/`, loaded with `/feature load`
- `docs/` - Reference docs: the project brief, research output, manual-testing guides, runbooks, `template-setup.md`
- `research/` - Research prompts used by `/research`; created the first time it runs

Optional (delete what the project doesn't use, and update this list):

- `api-contract.md` - Every endpoint the app calls or serves. Projects that talk to a separate backend keep it and add it to the startup imports in `CLAUDE.md`
- `design.md` - Visual direction, tokens and screen states for UI-heavy projects. Specs reference it with `@context/design.md`
- `screenshots/` - Visual references for specs, with notes in `screenshots/notes.md`

Outside this folder, `AGENTS.md` points the AI at the Next.js docs bundled in `node_modules/next/dist/docs/`, so it writes code for the installed version.

Workflow per phase: `/todo current` → `/todo spec` → `/feature load <spec>` → `/feature start` → `/feature test` → `/feature review` → `/todo done` → `/feature complete`.