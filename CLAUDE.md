# <Project Name>

<One-line pitch>

## Architecture

A Next.js App Router app with a streaming chat agent. The browser sends the visible conversation to `/api/chat`; the server runs the agent loop in `src/lib/agent/` against the provider chosen by `AI_PROVIDER` (Gemini, OpenAI or Anthropic, through their own SDKs) and streams NDJSON events back. The server is stateless.

<!-- Add at initialization: the data-layer profile (Full-stack or External API),
     where the data lives, and the external services the tools call. -->

## Context Files

Read the following to get the full context of the project:

- @AGENTS.md
- @context/project-overview.md
- @context/agent-spec.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md

`context/todo.md` is for developer-side use and is read by `/todo`. **Do not modify the project context based on it.** `context/evals.md` is read by `/ai eval`.

## Commands

- **Dev server**: `npm run dev` (http://localhost:3000; needs a key in `.env.local` to answer)
- **Build**: `npm run build` · **Production server**: `npm run start`
- **Every check**: `npm run check` (lint, typecheck, format check, tests, build)
- **Lint**: `npm run lint` · **Types**: `npm run typecheck`
- **Tests**: `npm test`, one file: `npx vitest run <path>`
- **Format**: `npm run format`
- **Agent evals**: `/ai eval` (real model, costs tokens, not part of `check`)

**IMPORTANT:**

- **Do not add 'co-authored by Claude'** to any commit message
- Ask before every commit; never commit while `npm run check` fails
- History entries in `current-feature.md` must not exceed 75 characters
- Do not edit `todo.md` unless told to via prompt or skill
- When a phase completes, ask to tick it in `todo.md` in the same commit
- Run `npm run format` before `npm run check`; never hand-format
- Never put a secret in a `NEXT_PUBLIC_` variable or a client component
- Provider SDKs and API keys stay in server code; client code imports only `types.ts` and `ndjson.ts` from `src/lib/agent/`
- Model ids only in `src/lib/agent/config.ts` or `*_MODEL` env vars, never from memory
- A prompt, tool or limit change updates `context/agent-spec.md` (and `context/evals.md` when behaviour changes) in the same turn
- Unit tests never call a real model; use the scripted adapter
<!-- Project-specific hard rules go here -->