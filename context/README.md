# Context

The context files that `CLAUDE.md` in the repo root points at. The files under "Loaded on startup" are @-imported by `CLAUDE.md`, so they are in Claude's context on every turn, along with `AGENTS.md`. Everything else is read on demand: by `/feature`, `/todo` and `/ai`, or when a spec references it.

Loaded on startup:

- `project-overview.md` - The project spec: purpose, users, features, routes, data, stack, constraints, open questions
- `agent-spec.md` - The agent spec: job, provider and model, system prompt versions, tools, limits, guardrails
- `coding-standards.md` - Code conventions for this repo: TypeScript, React, Next.js, the agent layer, styling, data layer, testing, plus the project's stack and rules
- `ai-interaction.md` - How to work with the AI: workflow, branches, commits, Specs Track Reality, when to stop and ask
- `current-feature.md` - The feature or fix being worked on now, plus the history of completed ones

Read on demand:

- `todo.md` - Ordered build phases, used by `/todo`. Never loaded on startup
- `evals.md` - Eval cases for the agent: what a user says and what the agent must and must not do. Run with `/ai eval`
- `features/` - Phase specs written by `/todo spec`, named `phase-<NN>-<kebab-title>.md` (split specs add a letter: `phase-07a-…`)
- `fixes/` - Fix specs for changes outside the `todo.md` phases, shaped like `features/`, loaded with `/feature load`
- `docs/` - Reference docs: `agent-loop.md` (how the agent loop and the providers work), `template-setup.md`, the project brief, research output, manual-testing guides, runbooks
- `research/` - Research prompts used by `/research`; created the first time it runs

Optional (delete what the project doesn't use, and update this list):

- `api-contract.md` - Every endpoint the app calls or serves. Projects that talk to a separate backend keep it and add it to the startup imports in `CLAUDE.md`
- `design.md` - Visual direction, tokens and screen states for UI-heavy projects. Specs reference it with `@context/design.md`
- `screenshots/` - Visual references for specs, with notes in `screenshots/notes.md`

Outside this folder, `AGENTS.md` points the AI at the Next.js docs bundled in `node_modules/next/dist/docs/`, so it writes code for the installed version.

Workflow per phase: `/todo current` → `/todo spec` → `/feature load <spec>` → `/feature start` → `/feature test` → `/feature review` → `/todo done` → `/feature complete`.