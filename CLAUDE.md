# <Project Name>

<One-line pitch>

## Architecture

<!-- Two or three lines, filled at initialization: a Next.js App Router app; the
     data-layer profile (Full-stack or External API); where the data lives; the
     external services it depends on. -->

## Context Files

Read the following to get the full context of the project:

- @AGENTS.md
- @context/project-overview.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md

`context/todo.md` is for developer-side use and is read by `/todo`. **Do not modify the project context based on it.**

## Commands

- **Dev server**: `npm run dev` (http://localhost:3000)
- **Build**: `npm run build` · **Production server**: `npm run start`
- **Every check**: `npm run check` (lint, typecheck, format check, tests, build)
- **Lint**: `npm run lint` · **Types**: `npm run typecheck`
- **Tests**: `npm test`, one file: `npx vitest run <path>`
- **Format**: `npm run format`

**IMPORTANT:**

- **Do not add 'co-authored by Claude'** to any commit message
- Ask before every commit; never commit while `npm run check` fails
- History entries in `current-feature.md` must not exceed 75 characters
- Do not edit `todo.md` unless told to via prompt or skill
- When a phase completes, ask to tick it in `todo.md` in the same commit
- Run `npm run format` before `npm run check`; never hand-format
- Never put a secret in a `NEXT_PUBLIC_` variable or a client component
<!-- Project-specific hard rules go here -->