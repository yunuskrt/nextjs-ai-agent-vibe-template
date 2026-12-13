# <Project Name>

<One-line pitch>

> Built from [`nextjs-vibe-template`](https://github.com/<your-user>/nextjs-vibe-template): a Next.js starter with a spec-driven Claude Code workflow.

---

## 🧩 Using this template

> Delete this whole section (down to the next `---`) in Step 7 of the checklist.

### What you get

| Area | Included |
| --- | --- |
| App | Next.js App Router, React, TypeScript (strict), `src/` layout, `@/*` alias |
| Styling | Tailwind CSS v4 (CSS-first, no config file) and a `cn()` helper |
| Quality | ESLint (flat config, `eslint-config-next`), Prettier, Vitest, one `npm run check` gate |
| Claude Code | `CLAUDE.md`, `AGENTS.md`, `context/` files, 4 skills (`/feature`, `/todo`, `/research`, `/cleanup`), 4 read-only subagents, Playwright MCP, shared permissions |
| Workflow | Spec-Driven Development: plan in `todo.md` → spec per phase → implement → test → review → complete |

Not included on purpose (decided per project, in Phase 01): UI component kit, data layer, auth, database, state library, i18n, analytics, deployment.

### Prerequisites

| Need | Check | Notes |
| --- | --- | --- |
| Node.js, current LTS | `node --version` | At least the minimum in the Next.js installation docs |
| npm | `npm --version` | The template uses npm and commits `package-lock.json` |
| Git and a GitHub account | `git --version` | |
| Claude Code | `claude --version` | |
| Context7 | — | The claude.ai Context7 connector, enabled. See `context/README.md` for the `.mcp.json` alternative. |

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

`npm run check` must pass on a fresh clone.

**2. Set the project identity**

- [ ] `package.json`: `"name"` → your project's kebab-case name.
- [ ] `src/app/layout.tsx`: replace `<Project Name>` and `<One-line pitch>` in `metadata`.
- [ ] `src/app/page.tsx`: replace `<Project Name>`.
- [ ] `CLAUDE.md`: replace `<Project Name>` and `<One-line pitch>`.
- [ ] This README: replace `<Project Name>`, `<One-line pitch>` and the template link.

**3. Bring in the source material**

- [ ] Put the brief (Markdown, PDF, notes) in `context/docs/`, e.g. `context/docs/brief.md`.
- [ ] Optional: reference images in `context/screenshots/`.

**4. Fill the project context with Claude Code**

Open the repo in Claude Code (`claude`). Run these as **separate prompts**, in order, and review each file before the next.

1. **Project overview**

   > Read `context/docs/<brief file>` and fill `context/project-overview.md` using the section skeleton already in it. Copy every rule, number and limit from the brief exactly; don't invent requirements. Anything the brief leaves undecided goes under Open Questions with a recommended answer and status Open. Remove a section only if it clearly doesn't apply, and tell me which. Don't write code.

2. **API contract** *(only if the app talks to a separate backend; otherwise delete `context/api-contract.md`)*

   > From `context/project-overview.md` and `<the backend's API docs>`, fill `context/api-contract.md`: every endpoint the app calls, with method, path, request and response fields with types, and error codes. Mark anything that depends on an Open Question. Then add `- @context/api-contract.md` to the Context Files list in `CLAUDE.md` and update `context/README.md`.

3. **Design** *(only for UI-heavy projects; otherwise delete `context/design.md`)*

   > From `context/project-overview.md` and the images in `context/screenshots/`, fill `context/design.md` using its skeleton. Describe the direction and the screen states; leave exact tokens marked "decided in the design phase". Don't write code.

4. **Standards and CLAUDE.md**

   > Fill `## Stack` and `## Project Rules` in `context/coding-standards.md` for this project, and add the brief's hard constraints to the IMPORTANT list in `CLAUDE.md`. Keep versions marked "decided in Phase 01". Don't touch the generic rules.

5. **Phases**

   > Break the project into ordered phases in `context/todo.md`, keeping its format and Phase 01. Each phase is one focused branch that ends with `npm run check` passing. Order them so each builds only on earlier ones: Phase 01 setup, then foundations (layout, data layer, shared UI), then features in dependency order, then hardening (errors, accessibility, performance), then deployment. Don't write specs yet.

- [ ] Commit: `git add -A && git commit -m "docs: add project context" && git push`

**5. Settle Phase 01**

- [ ] `/todo current` → should report **Phase 01 — Setup**.
- [ ] `/todo spec` → read `context/features/phase-01-setup.md` and answer its Open Questions (data-layer profile, UI kit, fonts, env vars, deployment target…). See `context/docs/template-setup.md` § 13, Phase I ("What Phase 01 should settle"), for the full list.

**6. Remove what the project doesn't need**

- [ ] Optional files you aren't using: `context/api-contract.md`, `context/design.md`, `context/screenshots/`.
- [ ] Update `context/README.md` so it lists only what exists.

**7. Finish**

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

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Routes (App Router): `page.tsx`, `layout.tsx`, route handlers |
| `src/components/<feature>/` | Components, one per file; `src/components/ui/` holds the UI kit |
| `src/hooks/` | Custom hooks shared by two or more components |
| `src/lib/` | Logic, helpers and services; tests sit next to them as `*.test.ts` |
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
| 5 | `/feature start` | Creates `feature/<name>`, implements goal by goal |
| 6 | `/feature test` | Adds unit tests where there is logic, runs them |
| 7 | `/feature review` | Goals, quality, scope, recorded deviations, `npm run check` |
| 8 | `/feature manual` *(UI/flows)* | Writes a manual-testing guide; `/feature manual run` follows it |
| 9 | **You** | Look at it in the browser |
| 10 | `/todo done` | Ticks the phase |
| 11 | `/feature complete` | Check, commit (after your OK), merge, delete branch, push |

Between phases:

- **A fix outside the plan:** ask Claude for a fix spec in `context/fixes/`, then `/feature load <name>` (branch `fix/<name>`).
- **Research before a hard phase:** write `context/research/<name>.md`, run `/research <name>`, read the result in `context/docs/`.
- **Housekeeping:** `/cleanup check` (report only), then approve items.
- **Audits:** "Use the `code-scanner` / `refactor-scanner` / `convention-auditor` / `ui-reviewer` agent on `<folder>`". Approve numbered findings; Claude writes a fix spec per batch.
- **Reordering:** `/todo list <N>` makes phase N next. `/todo remaining` shows what's left in the current phase.

## Customizing the template for a project

| To | Do |
| --- | --- |
| Add a UI kit | Phase 01: e.g. `npx shadcn@latest init`; components go to `src/components/ui/` |
| Choose the data layer | Phase 01: keep one profile in `coding-standards.md` § Data Layer, delete the other |
| Add E2E tests | A phase: Playwright Test in `e2e/`, a `test:e2e` script |
| Add an MCP server | `.mcp.json`, and allow its tools in `.claude/settings.json` |
| Add a project rule | `coding-standards.md` § Project Rules; a rule that must hold on every turn also goes in `CLAUDE.md` IMPORTANT |
| Add a context file loaded on startup | Create it in `context/`, add `- @context/<file>` to `CLAUDE.md`, list it in `context/README.md` |
| Change the workflow | Edit the skill in `.claude/skills/`; keep `README.md` and `context/README.md` in step |

## Project docs

- [`context/project-overview.md`](context/project-overview.md): the spec
- [`context/todo.md`](context/todo.md): build phases, in order
- [`context/README.md`](context/README.md): what every context file is for