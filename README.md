# <Project Name>

<One-line pitch>

> Built from [`nextjs-ai-agent-vibe-template`](https://github.com/<your-user>/nextjs-ai-agent-vibe-template): a Next.js AI agent starter with a spec-driven Claude Code workflow.

---

## 🧩 Using this template

> Delete this whole section (down to the next `---`) in Step 8 of the checklist.

### What you get

| Area | Included |
| --- | --- |
| App | Next.js App Router, React, TypeScript (strict), `src/` layout, `@/*` alias |
| Agent | A streaming chat agent: `/api/chat` route, a provider-neutral tool loop, Gemini, OpenAI and Anthropic adapters on their own SDKs, Zod tools, a versioned system prompt, limits, NDJSON streaming, a plain chat page |
| Styling | Tailwind CSS v4 (CSS-first, no config file) and a `cn()` helper |
| Quality | ESLint (flat config, `eslint-config-next`), Prettier, Vitest (the agent loop tested with a scripted fake model), one `npm run check` gate |
| Claude Code | `CLAUDE.md`, `AGENTS.md`, `context/` files (with `agent-spec.md` and `evals.md`), 5 skills (`/feature`, `/todo`, `/ai`, `/research`, `/cleanup`), 5 read-only subagents, Playwright MCP, shared permissions |
| Workflow | Spec-Driven Development: plan in `todo.md` → spec per phase → implement → test → review → complete; agent changes through `/ai tool`, `/ai prompt`, `/ai eval` |

Not included on purpose (decided per project): UI component kit, data layer, auth, database, conversation storage, RAG, rate limiting, observability vendor, live eval runner, deployment.

### Prerequisites

| Need | Check | Notes |
| --- | --- | --- |
| Node.js 22 or newer | `node --version` | The provider SDKs need Node.js 22 |
| npm | `npm --version` | The template uses npm and commits `package-lock.json` |
| Git and a GitHub account | `git --version` | |
| Claude Code | `claude --version` | |
| Context7 | — | The claude.ai Context7 connector, enabled. See `context/README.md` for the `.mcp.json` alternative. |
| An LLM API key | — | Gemini (free tier), OpenAI or Anthropic; only to run the agent, not for `npm run check` |

### Initialization checklist

Do these in order, right after cloning and before the first phase.

**1. Create the repo from the template**

- [ ] On the template's GitHub page: **Use this template → Create a new repository** (private).
- [ ] Clone it and install:

```bash
git clone https://github.com/<your-user>/<project-name>.git
cd <project-name>
npm install
npm run check
```

`npm run check` must pass on a fresh clone. It needs no API key.

**2. Run the demo agent**

- [ ] `cp .env.example .env.local`, set `AI_PROVIDER` and that provider's key.
- [ ] `npm run dev`, open http://localhost:3000 and ask "What time is it in Istanbul?". While the tool runs the page shows "Running tool: get_current_time"; the answer has "Used: get_current_time" under it. Ask "Write me a poem about cats": the demo agent declines.

**3. Set the project identity**

- [ ] `package.json`: `"name"` → your project's kebab-case name.
- [ ] `src/app/layout.tsx`: replace `<Project Name>` and `<One-line pitch>` in `metadata`.
- [ ] `src/app/page.tsx`: replace `<Project Name>`.
- [ ] `CLAUDE.md`, `context/agent-spec.md`, `context/evals.md`: replace `<Project Name>` and `<One-line pitch>`.
- [ ] This README: replace `<Project Name>`, `<One-line pitch>` and the template link.

**4. Bring in the source material**

- [ ] Put the brief (Markdown, PDF, notes) in `context/docs/`, e.g. `context/docs/brief.md`. Include what the agent should do, for whom, which data and actions it needs, and what it must never do.
- [ ] Optional: reference images in `context/screenshots/`.

**5. Fill the project context with Claude Code**

Open the repo in Claude Code (`claude`). Run these as **separate prompts**, in order, and review each file before the next.

1. **Project overview**

   > Read `context/docs/<brief file>` and fill `context/project-overview.md` using the section skeleton already in it. Copy every rule, number and limit from the brief exactly; don't invent requirements. Anything the brief leaves undecided goes under Open Questions with a recommended answer and status Open. Remove a section only if it clearly doesn't apply, and tell me which. Don't write code.

2. **Agent spec**

   > From `context/project-overview.md` and the brief, fill `context/agent-spec.md`: the agent's job, the providers to keep, the guardrails, state and observability. Under Tools, replace the template demo row with the tools the brief needs (name, what it returns, when to use it, side effects, confirmation, auth), marked "planned". Keep the Limits table and change a value only if the brief sets one. Put anything undecided under Open Questions in `project-overview.md`. Don't write code.

3. **Eval cases**

   > From `context/agent-spec.md` and the brief, replace the template demo cases in `context/evals.md` with cases for this agent: at least one per planned tool and one per guardrail, plus missing-data and out-of-scope cases. Keep the table format. Don't write code.

4. **API contract** *(only if the app talks to a separate backend; otherwise delete `context/api-contract.md`)*

   > From `context/project-overview.md` and `<the backend's API docs>`, fill `context/api-contract.md`: every endpoint the app calls, with method, path, request and response fields with types, and error codes. Mark anything that depends on an Open Question. Then add `- @context/api-contract.md` to the Context Files list in `CLAUDE.md` and update `context/README.md`.

5. **Design** *(only for UI-heavy projects; otherwise delete `context/design.md`)*

   > From `context/project-overview.md` and the images in `context/screenshots/`, fill `context/design.md` using its skeleton. Describe the direction and the screen states; leave exact tokens marked "decided in the design phase". Don't write code.

6. **Standards and CLAUDE.md**

   > Fill `## Stack` and `## Project Rules` in `context/coding-standards.md` for this project, complete the Architecture comment in `CLAUDE.md`, and add the brief's hard constraints to the IMPORTANT list in `CLAUDE.md`. Keep versions marked "decided in Phase 01". Don't touch the generic rules.

7. **Phases**

   > Break the project into ordered phases in `context/todo.md`, keeping its format and Phase 01. Each phase is one focused branch that ends with `npm run check` passing. Order them so each builds only on earlier ones: Phase 01 setup (providers, prompt, first tools, limits), then foundations (layout, data layer, shared UI), then the agent's tools in dependency order, then guardrails and confirmation flows, then hardening (errors, rate limiting, accessibility), then deployment. Don't write specs yet.

- [ ] Commit: `git add -A && git commit -m "docs: add project context" && git push`

**6. Settle Phase 01**

- [ ] `/todo current` → should report **Phase 01 — Setup**.
- [ ] `/todo spec` → read `context/features/phase-01-setup.md` and answer its Open Questions (providers and models, prompt, first tools, limits, data-layer profile, UI kit, env vars, deployment target…). See `context/docs/template-setup.md` § 14, Phase J ("What Phase 01 should settle"), for the full list.

**7. Remove what the project doesn't need**

- [ ] Providers you won't use: their file in `src/lib/agent/providers/`, their `PROVIDERS` entry and `loadAdapter` case, their env vars and their SDK (`npm uninstall <sdk>`). Usually done in Phase 01.
- [ ] Optional files you aren't using: `context/api-contract.md`, `context/design.md`, `context/screenshots/`.
- [ ] Update `context/README.md` so it lists only what exists.

**8. Finish**

- [ ] Delete this "Using this template" section.
- [ ] `npm run check`, commit `chore: initialize project from template`, push.
- [ ] Run the Phase 01 loop (below).

---

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint, failing on warnings |
| `npm run typecheck` | Generates Next.js route types, then `tsc --noEmit` |
| `npm run format` / `format:check` | Prettier write / check |
| `npm test` / `test:watch` | Vitest once / in watch mode |
| `npm run check` | lint + typecheck + format check + test + build: **the gate before every commit** |

## Environment variables

Copy `.env.example` to `.env.local` and fill it in. `.env.local` is gitignored. Every variable is documented in `.env.example`. Variables starting with `NEXT_PUBLIC_` are bundled into the browser: never put a secret in one.

| Variable | Required | What it does |
| --- | --- | --- |
| `AI_PROVIDER` | No (default `gemini`) | `gemini`, `openai` or `anthropic` |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` | The chosen provider's | Provider API key, server-only |
| `GEMINI_MODEL` / `OPENAI_MODEL` / `ANTHROPIC_MODEL` | No | Overrides `DEFAULT_MODELS` in `src/lib/agent/config.ts` |

## How the agent works

The browser sends the visible conversation to `POST /api/chat`. The route validates it, loads the adapter of the provider in `AI_PROVIDER`, and runs the loop in `src/lib/agent/loop.ts`: the model answers or asks for tools, the server runs the tools and sends the results back, until the model answers or the step limit is reached. Text and tool status stream back as NDJSON. The server keeps no state. See [`context/docs/agent-loop.md`](context/docs/agent-loop.md).

| Path | Purpose |
| --- | --- |
| `src/lib/agent/config.ts` | Provider choice, default models, limits |
| `src/lib/agent/prompts/` | The versioned system prompt |
| `src/lib/agent/tools/` | One tool per file, registered in `index.ts` |
| `src/lib/agent/loop.ts` | The provider-neutral agent loop |
| `src/lib/agent/providers/` | One adapter per provider SDK |
| `src/app/api/chat/route.ts` | Validates the request, streams the events |
| `src/components/chat/`, `src/hooks/use-agent-chat.ts` | The chat page and its client state |

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Routes (App Router): `page.tsx`, `layout.tsx`, route handlers |
| `src/components/<feature>/` | Components, one per file; `src/components/ui/` holds the UI kit |
| `src/hooks/` | Custom hooks shared by two or more components |
| `src/lib/` | Logic, helpers and services, the agent in `src/lib/agent/`; tests sit next to them as `*.test.ts` |
| `src/types/` | Shared types |
| `context/` | Project context for Claude Code: see [`context/README.md`](context/README.md) |
| `.claude/` | Skills (slash commands), subagents and shared settings |
| `CLAUDE.md`, `AGENTS.md` | Loaded by Claude Code on startup |

## Development workflow

Every change is a spec, a branch and one commit. Per phase:

| Step | Command | What happens |
| --- | --- | --- |
| 1 | `/todo current` | Names the next phase |
| 2 | `/todo spec` | Writes `context/features/phase-NN-<title>.md` (split into `a`, `b`… if large) |
| 3 | **You** | Read the spec, answer its Open Questions, edit it |
| 4 | `/feature load <spec>` | Copies it into `context/current-feature.md` |
| 5 | `/feature start` | Creates `feature/<name>`, implements goal by goal (`/ai tool` and `/ai prompt` inside it for agent work) |
| 6 | `/feature test` | Adds unit tests where there is logic, runs them |
| 7 | `/ai eval` *(agent changes)* | Runs the eval cases against the real model |
| 8 | `/feature review` | Goals, quality, scope, recorded deviations, `npm run check` |
| 9 | `/feature manual` *(UI/flows)* | Writes a manual-testing guide; `/feature manual run` follows it |
| 10 | **You** | Try it in the browser |
| 11 | `/todo done` | Ticks the phase |
| 12 | `/feature complete` | Check, commit (after your OK), merge, delete branch, push |

Between phases:

- **A fix outside the plan:** ask Claude for a fix spec in `context/fixes/`, then `/feature load <name>` (branch `fix/<name>`).
- **Research before a hard phase:** write `context/research/<name>.md`, run `/research <name>`, read the result in `context/docs/`.
- **Housekeeping:** `/cleanup check` (report only), then approve items.
- **Audits:** "Use the `code-scanner` / `refactor-scanner` / `convention-auditor` / `agent-reviewer` / `ui-reviewer` agent on `<folder>`". Approve numbered findings; Claude writes a fix spec per batch.
- **Reordering:** `/todo list <N>` makes phase N next. `/todo remaining` shows what's left in the current phase.

## Customizing the template for a project

| To | Do |
| --- | --- |
| Add a tool | `/ai tool <name>` inside a phase: file, schema, test, registration, agent-spec row, eval case |
| Change the system prompt | `/ai prompt <change>`: shows a diff, bumps the version, records why |
| Change a model | `*_MODEL` in `.env.local`, or `DEFAULT_MODELS` in `src/lib/agent/config.ts` for everyone |
| Remove a provider | Its adapter file, `PROVIDERS` entry, `loadAdapter` case, env vars and SDK |
| Add a provider | One adapter implementing `ProviderAdapter`, plus the same four places |
| Store conversations | A phase: a data layer, then send a conversation id instead of the full history |
| Add a live eval runner | A phase: a script that runs `context/evals.md` against the real model, outside `npm run check` |
| Add a UI kit | Phase 01: e.g. `npx shadcn@latest init`; components go to `src/components/ui/` |
| Choose the data layer | Phase 01: keep one profile in `coding-standards.md` § Data Layer, delete the other |
| Add an MCP server | `.mcp.json`, and allow its tools in `.claude/settings.json` |
| Add a project rule | `coding-standards.md` § Project Rules; a rule that must hold on every turn also goes in `CLAUDE.md` IMPORTANT |
| Change the workflow | Edit the skill in `.claude/skills/`; keep `README.md` and `context/README.md` in step |

## Project docs

- [`context/project-overview.md`](context/project-overview.md): the spec
- [`context/agent-spec.md`](context/agent-spec.md): the agent as built
- [`context/evals.md`](context/evals.md): what the agent must and must not do
- [`context/todo.md`](context/todo.md): build phases, in order
- [`context/README.md`](context/README.md): what every context file is for