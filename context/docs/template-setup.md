# `nextjs-vibe-template` — Template Setup Guide

> **Repository:** `nextjs-vibe-template`
> **Description:** Next.js starter template with a spec-driven Coding Agent workflow
> **Primary environment:** Claude Code · **Methodology:** Spec-Driven Development
> **Built against:** Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.3, ESLint 10.17.0, Prettier 3.10.2, Vitest 5.1.2 (2026-12-13).

This guide explains how this template is designed and how to build it from scratch. A project cloned from the template follows its README, fills the context skeletons and starts a Spec-Driven Claude Code workflow on day one.

It has four parts:

- **Part 1 — Overview.** Objectives, design principles and the template's fixed choices.
- **Part 2 — Design.** The target structure, the context architecture, the skills, subagents and the Spec-Driven workflow, each with the reasoning.
- **Part 3 — Build.** Ordered, manual implementation phases. You start with `create-next-app`, then delete, replace or create files: every file is written out in full under a heading with its exact path, and § 13.0 lists each one with its action. Nothing outside this guide is needed.
- **Part 4 — Verify.** Testing and validation criteria and the final readiness checklist.

### Contents

| § | Section |
| --- | --- |
| 1 | Objectives and design principles |
| 2 | Template choices |
| 3 | Workflow and code decisions |
| 4 | Repository structure |
| 5 | Important files and directories |
| 6 | Claude Code configuration and context architecture |
| 7 | Skills |
| 8 | Subagents |
| 9 | Slash commands and automation |
| 10 | Spec-Driven Development workflow |
| 11 | Project-specific context initialization |
| 12 | README content and initialization instructions |
| 13 | Implementation phases A–I: file manifest, then every file in full |
| 14 | Testing and validation criteria |
| 15 | Final checklist |
| App. A | Maintaining the template |
| App. B | Sources |

# Part 1 — Overview

## 1. Objectives and design principles

### 1.1 Objectives

1. **Clone and start.** A new Next.js project starts from `Use this template`, not from copying files out of an earlier project.
2. **Spec-Driven from the first commit.** The context files, skills and subagents that drive the spec → implement → validate loop are present and working on day one.
3. **Project-agnostic.** Nothing in the template names, describes or assumes a particular application.
4. **Self-explaining.** The README and `context/README.md` tell you what to fill in, in what order, and what is optional.

### 1.2 Design principles

| Principle | What it means in practice |
| --- | --- |
| **Generic only** | A practice is in the template only when every Next.js project benefits from it. Anything tied to one product or domain stays out. |
| **Three kinds of files** | **Reusable** (final, works after cloning), **project-specific skeleton** (exists, structured, empty, with fill-in instructions), **optional** (present only when a project needs it). Every file in the template belongs to exactly one kind (§ 5.1). |
| **Rules live in exactly one file** | `CLAUDE.md` holds only hard rules and commands; conventions live in `coding-standards.md`; workflow lives in `ai-interaction.md`. Nothing is restated. |
| **Small startup context** | Only the spec, the rules and the current state load on startup. Specs, docs, research and screenshots are read on demand. |
| **The template must stay green** | `npm run check` (lint, typecheck, format, test, build) passes on a fresh clone. |
| **No speculative infrastructure** | No auth, database, ORM, state library, i18n, analytics or UI components in the template. These are Phase 01 decisions, recorded in specs. |
| **Placeholders are explicit** | Project-specific values are `<Angle Bracket Placeholders>` or `<!-- instructions -->`, never invented sample content. |

---

## 2. Template choices

These choices are fixed in the template. Everything not listed here (auth, database, UI kit, state library and so on) is decided per project in Phase 01.

| Area | Choice |
| --- | --- |
| Starting point | `npx create-next-app@latest` with the flags in A1, then manual edits |
| Template contents | A minimal, runnable Next.js App Router app, plus the workflow (`CLAUDE.md`, `AGENTS.md`, `context/`, `.claude/`) |
| Language | TypeScript, strict mode |
| Source root | `src/` with the `@/*` → `./src/*` alias |
| Package manager | npm (`package-lock.json` committed) |
| Styling | Tailwind CSS v4, CSS-first (`@theme`), no `tailwind.config.*` |
| UI components | No kit. Tailwind v4 and a `cn()` helper only; Phase 01 picks a kit (for example shadcn/ui) or none |
| Data layer | Neutral. `coding-standards.md` documents two profiles, **Full-stack** (Server Actions, Route Handlers) and **External API** (a typed, mock-first client for a separate backend); Phase 01 keeps one and deletes the other |
| Formatter and linter | Prettier + ESLint flat config (`eslint-config-next`) + `eslint-config-prettier` |
| Unit tests | Vitest, Node environment, `src/**/*.test.ts` colocated |
| Browser testing | Playwright MCP, driven by Claude and the `ui-reviewer` agent. An E2E suite (Playwright Test) is added later as a project phase |
| Quality gate | Local only: `npm run check` runs lint, typecheck, format check, tests and build. Claude runs it before every commit; there is no CI and no `.github/` folder |
| Context layout | `context/` folder, @-imported from `CLAUDE.md` |
| Workflow skills | `/feature`, `/todo`, `/research`, `/cleanup` |
| Subagents | `code-scanner`, `refactor-scanner`, `convention-auditor`, `ui-reviewer` |
| Personal settings | Notification hooks, sounds and other personal preferences live in `~/.claude/settings.json`, never in the template |
| GitHub | github.com website plus plain `git`; no `gh` CLI needed |
| This guide's home | `context/docs/template-setup.md` |

---

# Part 2 — Design

## 3. Workflow and code decisions

The decisions below are what the template implements. Each one is enforced by a file in Part 3.

### 3.1 Workflow decisions

| # | Decision |
| --- | --- |
| W1 | Every unit of work is a spec file in `context/features/` (planned phase) or `context/fixes/` (out-of-plan change). Inline descriptions via `/feature load <text>` are allowed for small work. |
| W2 | `context/todo.md` is the single source of progress, edited only by `/todo` or on request. |
| W3 | `context/current-feature.md` holds exactly one loaded spec at a time; History is append-only, one line per feature, ≤ 75 characters. |
| W4 | Specs Track Reality: deviations are recorded under `## Notes` in the same turn; goals are never rewritten. |
| W5 | Open Questions in a spec are settled by you **before** `/feature start`. |
| W6 | `/feature test` runs before `/feature review`. |
| W7 | `/feature complete` refuses to commit unless `npm run check` passes, then makes one commit, merges, deletes the branch and pushes once. |
| W8 | Nothing is committed without permission. No Claude co-author line, enforced by `CLAUDE.md` **and** `settings.json` `attribution`. |
| W9 | Branches: `feature/<name>` for `features/` specs and inline loads, `fix/<name>` for `fixes/` specs. |
| W10 | Research before a hard phase: `/research <name>` writes a design note to `context/docs/`, never code. |
| W11 | Housekeeping and audits are report-first; code changes only after you approve numbered items. |
| W12 | When a decision is unclear, Claude asks with `AskUserQuestion` and gives a recommended option first. |

### 3.2 Code decisions

| # | Decision |
| --- | --- |
| C1 | Component template: `import React from 'react'`, `type Props = {...}` (even empty), arrow const, default export; ESLint configured so the template lints clean. |
| C2 | One component per file; private parts in a kebab-case subfolder named after the parent. `src/components/ui/` is exempt. |
| C3 | `@/` imports only for internal code. |
| C4 | Comments: only when necessary, one line, ≤ 75 characters. |
| C5 | Server Components by default; `'use client'` only where needed, as the first line. |
| C6 | Tailwind v4 CSS-first; colocated kebab-case CSS modules only when Tailwind is not enough; no inline styles except runtime values. |
| C7 | Zod at every boundary; types from `z.infer`; `{ success, data, error }` for fallible service results. |
| C8 | Secrets only in env vars; `NEXT_PUBLIC_*` is public. Server-only modules start with `import 'server-only'`. |
| C9 | Unit tests for `lib/`, hooks and Server Actions, not for components or pages; Node environment; no network or database. |
| C10 | One data-layer profile per project (Full-stack or External API), chosen in Phase 01. |

---

## 4. Repository structure

```text
nextjs-vibe-template/
├── AGENTS.md                         Next.js-managed agent block (docs in node_modules/next/dist/docs/)
├── CLAUDE.md                         Entry point: @-imports AGENTS.md and the context files, commands, hard rules
├── README.md                         What the template is, initialization checklist, workflow, commands
├── .claude/
│   ├── settings.json                 Shared permissions and attribution off. No personal items.
│   ├── agents/
│   │   ├── README.md
│   │   ├── code-scanner.md           Security, performance, quality scan (read-only)
│   │   ├── refactor-scanner.md       Duplication and extraction scan (read-only)
│   │   ├── convention-auditor.md     House-convention audit with a batch plan (read-only)
│   │   └── ui-reviewer.md            Visual, responsive and a11y review through Playwright MCP
│   └── skills/
│       ├── README.md
│       ├── feature/                  /feature load|start|test|review|manual|explain|complete
│       │   ├── SKILL.md
│       │   └── actions/{load,start,test,review,manual,explain,complete}.md
│       ├── todo/                     /todo current|done|remaining|list|spec
│       │   ├── SKILL.md
│       │   └── actions/{current,done,remaining,list,spec}.md
│       ├── research/SKILL.md         /research <name>: documentation only
│       └── cleanup/SKILL.md          /cleanup check|run
├── .mcp.json                         Playwright MCP
├── .env.example                      Documented env vars (none required by the template)
├── .gitignore  .prettierrc  .prettierignore
├── eslint.config.mjs  next.config.ts  tsconfig.json  vitest.config.mts
├── package.json  package-lock.json
├── context/
│   ├── README.md                     What every context file is for; startup vs on demand
│   ├── project-overview.md           SKELETON: the product spec
│   ├── coding-standards.md           REUSABLE + Stack and Project Rules to fill
│   ├── ai-interaction.md             REUSABLE: workflow, git, Specs Track Reality
│   ├── current-feature.md            REUSABLE, empty: the loaded spec + History
│   ├── todo.md                       SKELETON: Phase 01 only
│   ├── api-contract.md               OPTIONAL skeleton: External API profile only
│   ├── design.md                     OPTIONAL skeleton: visual direction and screen states
│   ├── docs/template-setup.md        This guide
│   ├── features/.gitkeep             Phase specs
│   ├── fixes/.gitkeep                Fix specs
│   └── screenshots/.gitkeep          OPTIONAL: visual references
└── src/
    ├── app/
    │   ├── globals.css               Tailwind v4 import, empty @theme
    │   ├── icon.svg                  Placeholder app icon (replaced in Phase 01)
    │   ├── layout.tsx                Root layout on the component template
    │   └── page.tsx                  Placeholder home page
    ├── components/ui/.gitkeep        Where the UI kit lands (Phase 01)
    ├── hooks/.gitkeep
    ├── lib/
    │   ├── utils.ts                  cn() helper
    │   └── utils.test.ts             Proves the Vitest pipeline
    └── types/.gitkeep
```

`context/research/` is not pre-created: `/research` creates it on first use. `src/actions/` (Full-stack) and `src/lib/api/` (External API) are created by Phase 01 once the profile is chosen.

---

## 5. Important files and directories

### 5.1 File classification

| File | Kind | Filled when | Loaded on startup |
| --- | --- | --- | --- |
| `CLAUDE.md` | Reusable with 3 placeholders (name, pitch, project hard rules) | Initialization | — (it is the entry point) |
| `AGENTS.md` | Reusable, managed by Next.js | Never by hand | ✅ via `@AGENTS.md` |
| `README.md` | Reusable; its "Using this template" section is deleted after initialization | Initialization | — |
| `.claude/**` | Reusable | Only when the workflow itself changes | Skills and agents load on use |
| `context/README.md` | Reusable | When an optional file is added | — |
| `context/ai-interaction.md` | Reusable | Rarely | ✅ |
| `context/coding-standards.md` | Reusable, with `## Stack` and `## Project Rules` to fill, and two data-layer profiles (one deleted in Phase 01) | Initialization + Phase 01 | ✅ |
| `context/current-feature.md` | Reusable, empty | By `/feature` | ✅ |
| `context/project-overview.md` | **Project-specific skeleton** | Initialization (before any phase) | ✅ |
| `context/todo.md` | **Project-specific skeleton** (Phase 01 only) | Initialization | ❌ (read by `/todo`) |
| `context/api-contract.md` | **Optional skeleton** (External API profile) | Phase 01, if kept | ✅ if kept (add the import) |
| `context/design.md` | **Optional skeleton** (UI-heavy projects) | Before the first UI phase, if kept | ❌ read on demand |
| `context/screenshots/` | **Optional** | When you collect references | ❌ |
| `context/docs/`, `features/`, `fixes/` | Reusable empty folders | Every phase | ❌ |
| `src/**` | Reusable minimal app | From Phase 01 | — |

### 5.2 What each important file is for

- **`CLAUDE.md`** — the only file Claude Code loads automatically. It is short on purpose: the product in one line, the `@`-imports, the commands, and the **IMPORTANT** list of hard rules (rules that must hold on every turn). Everything else is imported, not written here.
- **`AGENTS.md`** — written by `create-next-app` and kept current by `next dev`. It tells the agent to read the version-matched Next.js docs in `node_modules/next/dist/docs/` before writing Next.js code. Never edit inside its markers; commit its changes when `next dev` rewrites it.
- **`context/project-overview.md`** — the "what": the product, users, features, data, routes, constraints, non-goals, open questions. Changes are rare and deliberate.
- **`context/coding-standards.md`** — the "how" for code. Generic Next.js/TypeScript rules plus a `## Stack` (versions, libraries) and `## Project Rules` (project-specific conventions).
- **`context/ai-interaction.md`** — the "how" for working with Claude: workflow steps, git rules, Specs Track Reality, when to stop and ask.
- **`context/current-feature.md`** — the state: the loaded spec and the History of finished ones.
- **`context/todo.md`** — the plan: ordered phases. Read by `/todo`, not loaded on startup, so planning notes never leak into implementation context.
- **`context/api-contract.md`** *(optional)* — every endpoint the app calls or serves: method, path, request, response, errors. In the External API profile, the API client's Zod schemas must match it.
- **`context/design.md`** *(optional)* — visual direction, tokens, and a behaviour table for each screen state.
- **`context/docs/`** — reference docs: research output, manual-testing guides, runbooks, the original brief, and `template-setup.md`.

---

## 6. Claude Code configuration and context architecture

### 6.1 The three kinds of context

| Kind | Files | Written by | Changes |
| --- | --- | --- | --- |
| **Spec** — what to build | `project-overview.md`, `api-contract.md`, `design.md` | You, with Claude, at initialization | Rarely, deliberately |
| **Rules** — how to build | `CLAUDE.md`, `coding-standards.md`, `ai-interaction.md`, `AGENTS.md` | You at initialization; refined when a phase settles a convention | Occasionally |
| **State** — where we are | `todo.md`, `current-feature.md`, `features/`, `fixes/` | `/todo` and `/feature` | Every phase |

### 6.2 Loading model

```text
Session start
└── CLAUDE.md
    ├── @AGENTS.md                       Next.js docs pointer
    ├── @context/project-overview.md     spec
    ├── @context/coding-standards.md     rules
    ├── @context/ai-interaction.md       rules
    ├── @context/current-feature.md      state (the loaded spec only)
    └── (@context/api-contract.md)       only when the project keeps it

On demand
├── /todo …          reads context/todo.md
├── /feature load    reads context/features/<spec>.md or context/fixes/<spec>.md
├── /research        reads context/research/<name>.md, writes context/docs/
├── specs            may @-reference design.md, screenshots/, docs/, source files
└── node_modules/next/dist/docs/  read before writing Next.js code (AGENTS.md)
```

Why `todo.md` is not imported: it carries future phases and planning notes. Loading it on every turn invites scope creep ("while I'm here, phase 7 also needs…") and costs context, while `/todo` reads it whenever it runs. Watch for one trap: a line in `CLAUDE.md` that starts with `@context/todo.md` *is* an import, whatever the sentence after it says. The template writes the path in backticks, which Claude Code doesn't treat as an import.

Why `design.md` is not imported: it is only relevant to UI phases. A UI spec references it with `@context/design.md`, which loads it for that phase.

### 6.3 What goes where: project vs. personal configuration

| Setting | Location | Committed |
| --- | --- | --- |
| Shared permissions, attribution, project MCP servers | `.claude/settings.json`, `.mcp.json` | ✅ |
| Your machine-specific allows ("always allow" clicks) | `.claude/settings.local.json` (Claude Code writes them there) | ❌ gitignored |
| Personal notification hooks, sounds, language preferences | `~/.claude/settings.json`, `~/.claude/CLAUDE.md` | ❌ |
| Personal per-project notes | `CLAUDE.local.md` | ❌ gitignored |
| Context7 | claude.ai connector (recommended), or a `context7` entry in `.mcp.json` | connector: no |

Personal hooks (for example a desktop notification when Claude needs input) go in the `"hooks"` object of `~/.claude/settings.json`. They then work in every project on your machine, without being in any template.

### 6.4 MCP servers

- **Playwright MCP** in `.mcp.json`: used by `ui-reviewer`, by `/feature manual run`, and by Claude to verify UI work in the browser. Its output folder `.playwright-mcp/` is gitignored.
- **Context7**: `settings.json` pre-approves the claude.ai connector tools (`mcp__claude_ai_Context7__*`). If the connector isn't enabled in a session, add the server to `.mcp.json` (`{"type": "http", "url": "https://mcp.context7.com/mcp"}`) and allow `mcp__context7__*` instead.
- No other servers. A database or deployment MCP is a project decision, added in the phase that needs it.

---

## 7. Skills and their responsibilities

All skills live in `.claude/skills/<name>/SKILL.md`; the folder name is the slash command. Multi-action skills keep one file per action in `actions/`, so each action stays short and `SKILL.md` stays a router. Custom commands are now part of skills in Claude Code, so no `.claude/commands/` folder is needed.

| Skill | Actions | Responsibility | Writes |
| --- | --- | --- | --- |
| `/feature` | `load` | Copy a spec (or an inline description) into `current-feature.md`, Status = Not Started | `current-feature.md` |
|  | `start` | Check Goals and Open Questions, create `feature/` or `fix/` branch, implement goal by goal | code |
|  | `test` | Add Vitest tests where there is real logic; run `npm test` | tests |
|  | `review` | Goals met / missing, quality, scope creep, deviations recorded, `npm run check` | nothing |
|  | `manual` | Write a manual-testing guide to `context/docs/`; `manual run` follows it through Playwright | `context/docs/*-manual-testing.md` |
|  | `explain` | File-by-file explanation of the diff against `main` | nothing |
|  | `complete` | `npm run check`, reset `current-feature.md` + History, one commit, merge, delete branch, push once | git |
| `/todo` | `current` | Report the current phase (first `- [ ]`) and progress | nothing |
|  | `spec [N]` | Write one or more phase specs into `context/features/` | specs |
|  | `remaining` | Inspect the code, report ✅/🟡/❌ per deliverable, refresh the 🟡 marker | `todo.md` marker only |
|  | `done` | Tick the current phase after a `remaining` check | `todo.md` |
|  | `list <N>` | Promote phase N to be next | `todo.md` |
| `/research` | `<name>` | Run `context/research/<name>.md`, write documentation only | `context/docs/` |
| `/cleanup` | `check` / `run` | Housekeeping report; fix only approved items | code (run only) |

**Invocation model.** All four are workflow commands you trigger yourself. They keep the default model invocation, because Claude sometimes needs to run, for example, `/todo remaining` logic inside `/todo done`. If you ever find Claude starting `/feature complete` on its own, add `disable-model-invocation: true` to that skill's frontmatter.

---

## 8. Subagents and their responsibilities

All four are read-only (`Read, Glob, Grep`, plus browser tools for `ui-reviewer`) and run on `sonnet`. They report; they never edit. You approve numbered items and the main session (or a `fixes/` spec) makes the change.

| Agent | Use it when | Output |
| --- | --- | --- |
| `code-scanner` | Before a big phase, before a release, or on one folder after a risky change | 🔴 Critical / 🟡 Warnings / 🟢 Suggestions, with file, line, issue, fix |
| `refactor-scanner` | Duplication creeps in; before building on top of an area | 🔵 High / 🟢 Moderate / ⚪ Optional, with the helper to extract and the call sites |
| `convention-auditor` | After several phases, or before a cleanup batch | Numbered findings with severity and a batch plan; stops for approval |
| `ui-reviewer` | After a UI phase; before a release | Numbered visual, responsive (375/768/1280) and accessibility issues |

A **cleanup campaign** combines them: `/cleanup check` + `code-scanner` → approve → one `fixes/` spec per batch → `/feature` loop. § 10.6 describes the loop; a project can keep its campaign notes in `context/docs/`.

---

## 9. Slash commands and automation

- **Slash commands** = the four skills above. No other commands.
- **Built-in commands that fit the workflow** (no files needed): `/code-review` for a second review of the diff before `/feature complete`, `/init` is **not** used (the template's `CLAUDE.md` is hand-written and `/init` would overwrite it), `/memory` to check that `AGENTS.md` and the context files are loaded.
- **Hooks**: none in the template. A formatting hook (run Prettier after every edit) was considered and rejected: `.prettierignore` already excludes Markdown and context, and `npm run check` catches formatting before commit. A hook would add a silent moving part.
- **No CI**. The gate is local: `npm run check`, run by `/feature review` and `/feature complete` and required by `CLAUDE.md` before any commit. If a project later deploys through a platform that builds on push, that platform's build is the second check.

---

## 10. Spec-Driven Development workflow

### 10.1 Artifacts

| Artifact | Path | Created by | Lifetime |
| --- | --- | --- | --- |
| Project spec | `context/project-overview.md` (+ `api-contract.md`, `design.md`) | You + Claude at initialization | Whole project |
| Phase plan | `context/todo.md` | You + Claude at initialization; `/todo` maintains | Whole project |
| Research note | `context/research/<name>.md` → `context/docs/<name>.md` | You write the prompt; `/research` writes the doc | Kept as a record |
| Phase spec | `context/features/phase-NN[a]-<kebab>.md` | `/todo spec` | Kept, updated with deviations |
| Fix spec | `context/fixes/<kebab>.md` | Claude on request, or after an approved audit | Kept |
| Working copy | `context/current-feature.md` | `/feature load` | Reset by `/feature complete` |
| Manual test guide | `context/docs/<id>-manual-testing.md` | `/feature manual` | Kept |
| History | `## History` in `current-feature.md` | `/feature complete` | Append-only |

### 10.2 Lifecycle of one phase

```text
/todo current            which phase is next?
/todo spec               writes context/features/phase-NN-<title>.md (split into a, b… if big)
   ✋ YOU                 read the spec, answer its Open Questions, edit Goals and Out of Scope
/feature load <spec>     copies the spec into current-feature.md (Not Started)
/feature start           branch feature/<name>, In Progress, implement goal by goal
   ↺                     deviations → spec Notes, in the same turn
/feature test            Vitest for real logic; npm test
/feature review          ✅ ❌ ⚠️ 🚫 📝 + npm run check → Ready / Needs changes
(/feature manual)        UI or flow phases: a manual guide; "manual run" executes it
   ✋ YOU                 look at it in the browser
/todo done               ticks the phase after a remaining-check
/feature complete        check → reset + History → commit → merge → delete branch → push
```

### 10.3 Spec format

Every spec keeps `## Status`, `## Goals` and `## Notes` because `/feature` reads and writes them. Between Goals and Notes, a spec adds only the sections it needs:

| Section | When |
| --- | --- |
| `## Open Questions` | Anything to decide before building, each with a recommended answer |
| `## Out of Scope` | When the boundary is easy to cross |
| `## Contract` | Request/response or Server Action payload shapes |
| `## States` | A component's or flow's state table |
| `## Verification` | When proof needs more than one line in Notes |
| `## References` | `@` links to screenshots, docs sections or source files the spec anchors on |

**Splitting**: split a phase when layers are separately verifiable, when a later part depends on an earlier one, at roughly 8+ deliverables, or when verification stories differ. Two to four specs is the ceiling; each must leave `npm run check` green. When a phase splits into three or more, `/todo spec` also writes `phase-NN-0-overview.md` with the shared decisions and the regression baseline.

### 10.4 Progress tracking

- `todo.md`: `- [ ]` not started, `- [ ] 🟡 … — partially done: <what's left>` partial, `- [x]` done. Never another character inside the brackets (GitHub only renders `[ ]`, `[x]`). Completed phases at the top.
- `current-feature.md` `## Status`: Not Started → In Progress → Complete.
- History: one line, ≤ 75 characters, `Phase NN Title: what shipped` or `Fix Title: what changed`.
- Deviations in the spec's Notes. The spec is the long-form record (D's rich History entries move here).

### 10.5 Testing and validation per phase

| Gate | Command / action | Who |
| --- | --- | --- |
| Lint | `npm run lint` | Claude, inside `check` |
| Types | `npm run typecheck` | Claude, inside `check` |
| Format | `npm run format:check` (fix with `npm run format`) | Claude, inside `check` |
| Unit tests | `npm test` | `/feature test`, inside `check` |
| Build | `npm run build` | inside `check` |
| Runtime check | Open the page in Playwright MCP, read console errors | Claude during `start`/`review` for UI work |
| Manual guide | `/feature manual`, then `manual run` | When a flow can't be proven by tests |
| Visual review | `ui-reviewer` agent | After UI phases |
| Your look | Browser, one or two pages | Before `/feature complete` |

### 10.6 Fixes, audits and research between phases

- **A fix outside the plan**: "Write a fix spec for …" → `context/fixes/<kebab>.md` → `/feature load <name>` → normal loop on a `fix/` branch.
- **An audit**: `/cleanup check`, `code-scanner`, `refactor-scanner` or `convention-auditor` → you approve item numbers → Claude writes one `fixes/` spec per batch → normal loop. Never `/cleanup run` on a large codebase without approving items.
- **Research**: write `context/research/<name>.md` (Output, Research, Include, Sources) → `/research <name>` → read `context/docs/<name>.md` → `/todo spec` uses it.

### 10.7 Documentation updates

| When | Update |
| --- | --- |
| A spec deviates | The spec's Notes (and `current-feature.md` while loaded), same turn |
| A phase settles a version or library | `coding-standards.md` § Stack |
| A phase settles a convention | `coding-standards.md` § Project Rules (or the general section if it's generic) |
| A rule must hold on every turn | `CLAUDE.md` IMPORTANT list |
| A command or script changes | `CLAUDE.md` Commands and `README.md` Commands |
| An endpoint changes | `api-contract.md`, same turn |
| An optional context file is added | `context/README.md` |

`/cleanup check` item 7 compares the context files with the code, so drift is caught periodically.

---

## 11. Project-specific context initialization strategy

Initialization happens once, right after cloning, before Phase 01. It is done **with Claude Code**, one prompt per file, in dependency order, reviewing each file before the next.

| Order | File | Input | Output |
| --- | --- | --- | --- |
| 0 | `context/docs/` | Your brief, notes, sketches | The source material, in the repo |
| 1 | `project-overview.md` | The brief | Every section filled; unknowns as Open Questions |
| 2 | `api-contract.md` *(External API only)* | Overview + the backend's API docs | Endpoints and shapes |
| 3 | `design.md` *(optional)* | Overview + `screenshots/` | Direction, tokens to decide, screen states |
| 4 | `coding-standards.md` § Stack and § Project Rules, `CLAUDE.md` placeholders | Overview | Stack marked "decided in Phase 01"; hard rules |
| 5 | `todo.md` | All of the above | Ordered phases, Phase 01 first |

Rules for the prompts:

- Copy facts from the brief exactly; never invent requirements. Anything undecided goes to Open Questions with a recommended answer and `Status: Open`.
- No code during initialization.
- Each prompt keeps the skeleton's headings. Empty sections are removed only if they truly don't apply (for example, no 🔐 Auth for a static site), and the removal is mentioned.

The exact prompts are in the README (§ 12, Step 4) so they travel with every project.


---

## 12. README content and initialization instructions

The template's `README.md` serves two readers at once: you right after cloning, and anyone opening the project later. It does this with one section, **"Using this template"**, that you delete at the end of initialization (Step 7 of its checklist). Everything else stays valid for the project, so nothing is written twice.

Create it in Step H1 with exactly this content:

#### `README.md`

````markdown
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
````


---

# Part 3 — Build the template

## 13. Implementation phases

You build the template **by hand**, starting from `create-next-app`. After that, every step either **deletes** a generated file, **replaces** a file with the full content given here, or **creates** a new file with the full content given here. Paste each content block as it is. Nothing is copied from another project.

> **Verified.** Phase A–C were run on 2026-12-12 with `create-next-app@latest` (Next.js 16.5.1): the generated file list below is what it produced, and `npm run check` passed on the result, with every gate in C8 failing when it should.

| Phase | Delivers | Ends with |
| --- | --- | --- |
| A | `create-next-app` output, cleaned; extra packages installed | Only the files the template keeps |
| B | Config files: Next.js, ESLint, Prettier, Vitest, `package.json` scripts, git ignore, env example | All config files final |
| C | The minimal app, first green check, GitHub repo | `npm run check` passes, every gate proven to bite, pushed |
| D | `context/` files | Every file exists with the right kind of content |
| E | `AGENTS.md` and `CLAUDE.md` | `/memory` lists the imports |
| F | `.claude/` settings, skills, agents; `.mcp.json` | Every skill in the `/` menu, every agent in `/agents` |
| G | `README.md`, `context/docs/template-setup.md` | Docs match the tree |
| H | Verification, commit, **Template repository** flag | § 14 passes |
| I | Dry run: a throwaway project from the template | Phase 01 spec written, then deleted |

### 13.0 File manifest

Every file in the finished template. **Action** says what you do with it.

| # | Path | Action | Step |
| --- | --- | --- | --- |
| 1 | `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (and the `public/` folder) | 🗑️ Delete | A2 |
| 2 | `src/app/favicon.ico` | 🗑️ Delete | A2 |
| 3 | `tsconfig.json` | ✅ Keep as generated | A4 |
| 4 | `next-env.d.ts` | ✅ Keep as generated (gitignored, never committed) | A4 |
| 5 | `AGENTS.md` | ✅ Keep as generated | E1 |
| 6 | `package.json` | ✏️ Replace | B1 |
| 7 | `next.config.ts` | ✏️ Replace | B2 |
| 8 | `eslint.config.mjs` | ✏️ Replace | B3 |
| 9 | `.prettierrc` | ➕ Create | B4 |
| 10 | `.prettierignore` | ➕ Create | B5 |
| 11 | `vitest.config.mts` | ➕ Create | B6 |
| 12 | `.gitignore` | ✏️ Replace | B7 |
| 13 | `.env.example` | ➕ Create | B8 |
| 14 | `src/app/globals.css` | ✏️ Replace | C1 |
| 15 | `src/app/layout.tsx` | ✏️ Replace (placeholders stay) | C2 |
| 16 | `src/app/page.tsx` | ✏️ Replace (placeholder stays) | C3 |
| 16a | `src/app/icon.svg` | ➕ Create (placeholder) | C3a |
| 17 | `src/lib/utils.ts` | ➕ Create | C4 |
| 18 | `src/lib/utils.test.ts` | ➕ Create | C5 |
| 19 | `src/components/ui/.gitkeep`, `src/hooks/.gitkeep`, `src/types/.gitkeep` | ➕ Create (empty) | C6 |
| 20 | `package-lock.json` | Written by `npm install` | A3, C7 |
| 21 | `context/features/.gitkeep`, `context/fixes/.gitkeep`, `context/screenshots/.gitkeep` | ➕ Create (empty) | D0 |
| 22 | `context/README.md` | ➕ Create | D1 |
| 23 | `context/ai-interaction.md` | ➕ Create | D2 |
| 24 | `context/coding-standards.md` | ➕ Create (placeholders stay) | D3 |
| 25 | `context/current-feature.md` | ➕ Create | D4 |
| 26 | `context/project-overview.md` | ➕ Create (skeleton) | D5 |
| 27 | `context/todo.md` | ➕ Create (skeleton) | D6 |
| 28 | `context/api-contract.md` | ➕ Create (optional skeleton) | D7 |
| 29 | `context/design.md` | ➕ Create (optional skeleton) | D8 |
| 30 | `CLAUDE.md` | ➕ Create (placeholders stay) | E2 |
| 31 | `.claude/settings.json` | ➕ Create | F1 |
| 32 | `.mcp.json` | ➕ Create | F2 |
| 33 | `.claude/skills/README.md` | ➕ Create | F3 |
| 34–41 | `.claude/skills/feature/SKILL.md` + `actions/{load,start,test,review,manual,explain,complete}.md` | ➕ Create | F4 |
| 42–47 | `.claude/skills/todo/SKILL.md` + `actions/{current,done,remaining,list,spec}.md` | ➕ Create | F5 |
| 48 | `.claude/skills/research/SKILL.md` | ➕ Create | F6 |
| 49 | `.claude/skills/cleanup/SKILL.md` | ➕ Create | F7 |
| 50–54 | `.claude/agents/{README,code-scanner,refactor-scanner,convention-auditor,ui-reviewer}.md` | ➕ Create | F8 |
| 55 | `README.md` | ✏️ Replace | G1 |
| 56 | `context/docs/template-setup.md` | ➕ Create: this guide, plus one "Built against" line | G2, H2 |

"Placeholders stay" means the `<Project Name>`-style text is part of the template: each project replaces it when it initializes (README checklist, Step 2).

Never committed (generated or ignored): `node_modules/`, `.next/`, `next-env.d.ts`, `.env.local`, `.playwright-mcp/`, `.claude/settings.local.json`, `CLAUDE.local.md`.

### Before you start

| Need | Check | Notes |
| --- | --- | --- |
| Node.js, current LTS | `node --version` | At least the minimum in the Next.js installation docs. |
| npm | `npm --version` | |
| Git + GitHub account | `git --version` | If `git push` asks for a password, use a personal access token or SSH. |
| Claude Code | `claude --version` | |
| Context7 connector | — | Enabled on claude.ai. |

> **Versions.** The versions in this guide are what `@latest` gave on 2026-12-12. Newer releases are fine: keep the versions `npm` writes for you, and if a config key has changed, the version-matched docs win (`node_modules/next/dist/docs/` for Next.js, Context7 for the rest).

---

### Phase A — Create the app with `create-next-app`, then clean it

#### A1. Generate the app

```bash
cd ~/dev
npx create-next-app@latest nextjs-vibe-template \
  --ts --eslint --tailwind --app --src-dir \
  --import-alias "@/*" --use-npm --agents-md --no-react-compiler --yes
cd nextjs-vibe-template
```

| Flag | Why |
| --- | --- |
| `--ts --eslint --tailwind --app --src-dir --import-alias "@/*"` | TypeScript, ESLint, Tailwind v4, App Router, `src/`, `@/*` |
| `--use-npm` | npm and `package-lock.json` |
| `--agents-md` | Writes `AGENTS.md` with the Next.js docs pointer |
| `--no-react-compiler` | A project turns it on in Phase 01 if it wants it |
| `--yes` | Defaults for anything else, so no prompt changes the result |

It installs packages and makes the first git commit ("Initial commit from Create Next App"). It generates exactly these files:

```text
.gitignore
AGENTS.md
README.md
eslint.config.mjs
next-env.d.ts          (gitignored)
next.config.ts
package.json
public/file.svg
public/globe.svg
public/next.svg
public/vercel.svg
public/window.svg
src/app/favicon.ico
src/app/globals.css
src/app/layout.tsx
src/app/page.tsx
tsconfig.json
```

No `CLAUDE.md` and no `postcss.config.mjs`: current `create-next-app` wires Tailwind through the `@tailwindcss/turbopack` loader in `next.config.ts` (older projects use `@tailwindcss/postcss` with a `postcss.config.mjs`; the template follows the current generator).

#### A2. Delete the boilerplate

```bash
rm public/file.svg public/globe.svg public/next.svg public/vercel.svg public/window.svg
rmdir public
rm src/app/favicon.ico
```

Next.js doesn't need a `public/` folder; the first project that serves a static file creates it. C3a replaces the Next.js favicon with a neutral placeholder `icon.svg`. `README.md` is replaced in G1; leave it until then.

#### A3. Install the extra packages

```bash
npm install -D "@types/node@^22" prettier eslint-config-prettier vitest
npm install clsx tailwind-merge
```

Keep the quotes around `"@types/node@^22"`: zsh (the macOS default shell) reads `^` as a pattern character and fails with `no matches found` without them.

- `@types/node@^22`: the generated `^20` conflicts with Vitest's peer range (`^22.0.0 || >=24.0.0`) and `npm install` fails with `ERESOLVE` without this.
- `prettier` + `eslint-config-prettier`: formatting, with ESLint's style rules turned off.
- `vitest`: unit tests.
- `clsx` + `tailwind-merge`: the `cn()` helper.

#### A4. Files kept exactly as generated

Don't edit these:

- **`tsconfig.json`**: strict mode and `"@/*": ["./src/*"]` are already set. Keep it as generated.
- **`next-env.d.ts`**: generated by Next.js and gitignored.
- **`AGENTS.md`**: checked in E1.

---

### Phase B — Config files

#### B1. `package.json` (✏️ replace)

The versions are what A1 and A3 installed on 2026-12-12. **If yours are newer, keep your version numbers** and change only `"scripts"`. The scripts add `typecheck`, `check`, the format scripts and `--max-warnings=0` to the generated ones.

```json
{
  "name": "nextjs-vibe-template",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint --max-warnings=0",
    "typecheck": "next typegen && tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest run",
    "test:watch": "vitest",
    "check": "npm run lint && npm run typecheck && npm run format:check && npm test && npm run build"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "next": "16.5.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "^3.7.3"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "4.3.3",
    "@types/node": "^22.20.8",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.1",
    "eslint-config-prettier": "^10.2.0",
    "prettier": "^3.10.2",
    "tailwindcss": "4.3.3",
    "typescript": "^5",
    "vitest": "^5.1.2"
  }
}
```

- `lint` fails on warnings too, so an unused variable (a warning in the ESLint config) can't slip through.
- `typecheck` runs `next typegen` first, so the global `PageProps` / `LayoutProps` route types exist before `tsc` runs.
- `check` is the single "build passes" gate. `CLAUDE.md` and the skills call it; there is no CI, so this is the one gate.

#### B2. `next.config.ts` (✏️ replace)

Same settings as generated; only the placeholder comment is gone and the quotes follow Prettier.

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
```

- `turbopack.rules` is how Tailwind v4 runs: don't remove it.
- `cacheComponents` and `partialPrefetching` are the generator's defaults. They are kept, and recorded in `coding-standards.md` § Next.js, because they change how data fetching must be written. Phase 01 can turn them off if a project needs to.
- Don't add experimental flags or workarounds here, and don't set `agentRules: false` (it stops Next.js from managing `AGENTS.md`).

#### B3. `eslint.config.mjs` (✏️ replace)

Changes from the generated file: `eslint-config-prettier` added last among the shared configs, and two rule changes that make the component template (§ D3) lint clean: an empty `type Props = {}` and an unused `React` import.

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      // The component template keeps an empty Props type
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowObjectTypes: 'always' },
      ],
      // The template imports React; react-jsx doesn't need it
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { varsIgnorePattern: '^React$' },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
```

#### B4. `.prettierrc` (➕ create)

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 80,
  "tabWidth": 2,
  "arrowParens": "always",
  "endOfLine": "auto"
}
```

#### B5. `.prettierignore` (➕ create)

```text
.next
out
build
node_modules
next-env.d.ts
package-lock.json
public

# Project docs are maintained by hand, not formatted
context
.claude
*.md
```

#### B6. `vitest.config.mts` (➕ create)

```ts
import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
```

#### B7. `.gitignore` (✏️ replace)

Changes from the generated file: the first comment line removed, `!.env.example` added under `.env*`, and the Playwright MCP and Claude Code blocks added at the end.

```text
# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files: .env.example is the only one committed
.env*
!.env.example

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# playwright mcp
.playwright-mcp/

# claude code: personal, never shared
.claude/settings.local.json
CLAUDE.local.md
```

#### B8. `.env.example` (➕ create)

```bash
# Copy to .env.local and fill in. .env.local is gitignored.
# NEXT_PUBLIC_ values ship in the browser bundle: never put a secret
# in one. Restart `npm run dev` after a change.
#
# The template needs no variables. Each phase that introduces one adds
# it here with a comment: what it is, whether it is required, and an
# example value that is not a real secret.

# EXAMPLE_API_URL=http://localhost:8080
```

---

### Phase C — Minimal app, first check, GitHub

#### C1. `src/app/globals.css` (✏️ replace)

Removes the generator's colour variables, dark-mode media query, Geist font variables and `body` styles: those are design decisions for each project.

```css
@import 'tailwindcss';

/* Project tokens go in @theme (Tailwind v4 has no config file). */
@theme {
}
```

A UI kit added in Phase 01 (for example with `npx shadcn@latest init`) rewrites this file; that is expected.

#### C2. `src/app/layout.tsx` (✏️ replace)

Removes the Geist fonts and the "Create Next App" metadata, and puts the layout on the component template.

```tsx
import React from 'react';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { template: '%s · <Project Name>', default: '<Project Name>' },
  description: '<One-line pitch>',
};

type Props = LayoutProps<'/'>;

const RootLayout = ({ children }: Props) => {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
};

export default RootLayout;
```

#### C3. `src/app/page.tsx` (✏️ replace)

Removes the Next.js logos, links and marketing copy.

```tsx
import React from 'react';

type Props = PageProps<'/'>;

const HomePage = ({}: Props) => {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-2xl font-semibold">&lt;Project Name&gt;</h1>
    </main>
  );
};

export default HomePage;
```

#### C3a. `src/app/icon.svg` (➕ create)

Replaces the deleted `favicon.ico`. Without an icon the browser requests `/favicon.ico` and logs a 404 on every page. Next.js adds the `<link rel="icon">` tag for it; a project swaps it for its own icon in Phase 01.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#171717" />
  <circle cx="16" cy="16" r="6" fill="#fafafa" />
</svg>
```

#### C4. `src/lib/utils.ts` (➕ create)

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```

#### C5. `src/lib/utils.test.ts` (➕ create)

```ts
import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('joins class names and skips empty values', () => {
    expect(cn('p-2', undefined, 'text-sm')).toBe('p-2 text-sm');
  });

  it('lets the later Tailwind class win a conflict', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
  });
});
```

It proves the Vitest pipeline and the `@/` alias, and keeps `vitest run` from failing on "no test files".

#### C6. Empty folders (➕ create)

```bash
mkdir -p src/components/ui src/hooks src/types
touch src/components/ui/.gitkeep src/hooks/.gitkeep src/types/.gitkeep
```

#### C7. Format and run the first check

```bash
npm install
npm run format
npm run check
npm run dev
```

- `npm install` is only needed if your `package.json` versions differ from what A1 and A3 installed (for example, you pasted B1 as it is over newer versions).
- `npm run dev` serves http://localhost:3000; stop it with Ctrl+C once you've seen the page.

- `npm run check` must pass: lint, typecheck, format check, 2 tests, build.
- The page shows the `<Project Name>` heading.
- `npm run dev` may rewrite `AGENTS.md` when the installed Next.js has newer agent rules; commit what it writes.

#### C8. Prove the gates bite

Each change must make its command fail. Undo it right after.

1. Add `const unused = 1;` to `src/lib/utils.ts` → `npm run lint` fails.
2. Change `'p-4'` to `"p-4"` in `src/lib/utils.test.ts` → `npm run format:check` fails; `npm run format` fixes it.
3. Add `export const x: string = 1;` to `src/lib/utils.ts` → `npm run typecheck` fails.
4. Change the expected `'p-4'` to `'p-5'` in `utils.test.ts` → `npm test` fails.

#### C9. Create the GitHub repo and push

1. On github.com: **New repository** → `nextjs-vibe-template`, description `Next.js starter template with a spec-driven Coding Agent workflow`, **Private**. Leave README, `.gitignore` and license **unchecked**, so the repo starts empty.
2. Push. `git branch -M main` makes sure the branch is called `main` whatever your git default is; the generator's first commit stays in the history.

```bash
git branch -M main
git add -A
git commit -m "chore: clean the generated app and add tooling"
git remote add origin https://github.com/<your-user>/nextjs-vibe-template.git
git push -u origin main
```


---

### Phase D — The `context/` folder

#### D0. Folders (➕ create)

```bash
mkdir -p context/docs context/features context/fixes context/screenshots
touch context/features/.gitkeep context/fixes/.gitkeep context/screenshots/.gitkeep
```

| File | Kind |
| --- | --- |
| `README.md`, `ai-interaction.md`, `current-feature.md` | Reusable, final |
| `coding-standards.md` | Reusable + sections to fill |
| `project-overview.md`, `todo.md` | Project-specific skeleton |
| `api-contract.md`, `design.md`, `screenshots/` | Optional |
| `docs/template-setup.md` | This guide (Phase H) |

#### D1. `context/README.md`

```markdown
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
```

#### D2. `context/ai-interaction.md`

How Claude works with you: communication, the feature workflow, branching, commits, review. Reusable as is; "Specs Track Reality" is the rule that keeps specs honest.

```markdown
# AI Interaction Guidelines

## Communication

- Be concise and direct
- Explain non-obvious decisions briefly
- Ask before large refactors or architectural changes
- Don't add features not in the project spec
- Never delete files without clarification
- When a decision is unclear, ask with `AskUserQuestion`, recommended option first

## Workflow

This is the common workflow for every feature and fix:

1. **Document** - Document the feature in @context/current-feature.md
2. **Branch** - Create a new branch for the feature or fix
3. **Implement** - Implement the feature or fix described in @context/current-feature.md
4. **Test** - Verify it actually works, then run the checks and fix any errors:
   - Open the affected pages in the browser (Playwright MCP): the happy path, empty, loading and error states, and the console free of errors
   - Unit tests for new logic (`/feature test`)
   - `npm run check` (lint, typecheck, format check, tests, build)
5. **Iterate** - Iterate and change things if needed
6. **Commit** - Only after `npm run check` passes and everything works
7. **Merge** - Merge to main
8. **Delete Branch** - Delete the branch after merge
9. **Review** - Review AI-generated code periodically and on demand
10. Mark as completed in @context/current-feature.md and add to History

Do NOT commit without permission or while `npm run check` fails. If it fails, fix the issues first.

### Specs Track Reality

A spec is a record of what was built, not only a plan for it. **Whenever implementation, review or testing departs from the spec, update the spec file in `context/features/` or `context/fixes/` — and `current-feature.md` while it holds that spec — in the same turn the deviation is made.** Never leave the spec describing something that was not built.

This covers:

- A goal implemented differently than written, or solved by a different mechanism
- A goal dropped, deferred to a later phase, or added because the phase was unbuildable without it
- A dependency, version or tool swapped for another, and why
- A tuned value the spec asked to have recorded — thresholds, timings, limits
- A constraint that turned out to conflict with another, and which one won

Record it as a short bullet under `## Notes`, headed **Deviations recorded during implementation**, naming what changed and the reason in one line. A deviation is not a failure — an unrecorded one is, because the next phase reads the spec and not the diff.

Do not rewrite the original goals to match what happened. The goal stays as written and the deviation sits beside it, so the gap between intent and outcome stays visible.

### Open Questions

A spec's `## Open Questions` are answered by the developer before `/feature start`. If one is still open at start, stop and ask; don't pick an answer silently.

## Branching

Create a new branch for every feature or fix: **feature/[name]** for specs in `context/features/` and inline features, **fix/[name]** for specs in `context/fixes/`. Ask to delete the branch once merged.

## Commits

- Ask before committing (don't auto-commit)
- Use conventional commit messages (feat:, fix:, chore:, test:, docs:, refactor:)
- Keep commits focused (one feature or fix per commit)
- Never put "Generated with Claude" or a "Co-authored-by: Claude" line in a commit message

## When Stuck

- If something isn't working after 2-3 attempts, stop and explain the issue
- Don't keep trying random fixes
- Ask for clarification if requirements are unclear

## Code Changes

- Make minimal changes to accomplish the task
- Don't refactor unrelated code unless asked
- Don't add "nice to have" features
- Preserve existing patterns in the codebase
- Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (see `AGENTS.md`). For other libraries, look up the API with Context7; don't rely on memory for version-specific APIs

## Code Review

Review AI-generated code periodically, especially for:

- Security (auth checks, input validation, secrets reaching the client bundle)
- Performance (unnecessary client components, re-renders, waterfalls, large imports)
- Logic errors (edge cases, empty and error states)
- Patterns (matches the existing codebase and `coding-standards.md`?)
```

#### D3. `context/coding-standards.md`

One file for all code conventions. Reusable as is, except `## Stack`, `## Data Layer` and `## Project Rules`, which are completed per project.

````markdown
# Coding Standards

## Stack

<!-- Filled in by Phase 01. Exact versions come from package.json. -->

- Next.js <version> (App Router), React <version>, TypeScript <version> (strict)
- Tailwind CSS v4; UI kit: <none | shadcn/ui (Radix) | shadcn/ui (Base UI) | other>
- Data layer profile: <Full-stack | External API> (see Data Layer)
- Validation: <Zod version>; server state: <none | TanStack Query | …>
- Testing: Vitest; browser checks through Playwright MCP
- Hosting: <Vercel | other>

## TypeScript

- Strict mode. No `any`: use proper types or `unknown`.
- Types for component props, API and Server Action payloads, and domain data.
- Infer where obvious; annotate where it helps clarity.
- `type` for composition, `interface` where extension is useful.
- `async`/`await` for asynchronous code.
- Shared types in `src/types/<feature>.ts`. Where Zod is used, types come from `z.infer`, never written by hand beside a schema.

## Imports

- All internal imports use the `@/` alias (`import { cn } from '@/lib/utils'`). Relative imports (`./`, `../`) for internal code are not accepted.
- In a client component, `'use client'` is the first line; `import React from 'react'` is the first import, and other `react` names join it: `import React, { useState, type ReactNode } from 'react'`.

## React

- Functional components only.
- Hooks for state and side effects; reusable logic in custom hooks. A hook used by one component lives with it; a hook two files share goes to `src/hooks/`.
- One responsibility per component.

### Component and page template

Every component and page follows this structure:

```tsx
import React from 'react';
import styles from './component-name.module.css';

type Props = {};

const ComponentName = ({}: Props) => {
  return <div className={styles.root}>…</div>;
};

export default ComponentName;
```

- Keep `type Props` even when empty. Pages and layouts use Next's global helpers: `type Props = PageProps<'/route'>`, `type Props = LayoutProps<'/route'>`.
- Import a CSS module only when the component has custom CSS.
- Non-component exports (constants, types) are named exports beside the default export. A props type other files import is exported under its own name, and the file adds `type Props = <ThatType>`.
- Union or generic props keep a single `props` parameter instead of destructuring.
- ESLint allows the empty `Props` type and the unused `React` import on purpose. Don't "fix" either.

### One component per file

- A component used only by its parent moves to a subfolder named after the parent in kebab-case: `orders/OrderTable.tsx` stays, its parts go to `orders/order-table/Row.tsx`.
- A component other files also use stays top-level in its folder.
- Parts share class constants through a sibling `styles.ts`, and other shared values through `shared.ts`, never by importing back from the parent.
- Exempt: `src/components/ui/` (kit files with several parts). Each part still uses an arrow const and its own `<Name>Props`, with named exports.

## Next.js

- Server Components by default. `'use client'` only for interactivity, hooks, browser APIs or client-only libraries, and only on the file that needs it.
- Dynamic routes for resource pages (`[id]`); route groups `(group)` for layout sections.
- `loading.tsx`, `error.tsx` and `not-found.tsx` where a route can be slow, fail or miss.
- Metadata through the `metadata` export or `generateMetadata`.
- `next/image` for images and `next/font` for fonts.
- Cache Components is on (`cacheComponents: true` in `next.config.ts`, the `create-next-app` default). Request-time data (cookies, headers, `searchParams`, uncached fetches) goes inside a `<Suspense>` boundary, or is cached with `'use cache'`. Follow the Cache Components guide in the bundled docs before the first data phase.
- Read the version-matched guide in `node_modules/next/dist/docs/` before using an API you haven't used in this project.

## Data Layer

<!-- Phase 01 keeps ONE profile and deletes the other, then records the choice in ## Stack. -->

### Profile: Full-stack (the app owns its data)

- Mutations go through Server Actions in `src/actions/<feature>.ts`. Each validates its input with Zod and returns `{ success, data, error }`.
- Route Handlers (`app/**/route.ts`) only when an explicit HTTP endpoint is needed: webhooks, file upload/download, specific status codes or headers, or another client.
- Server Components read data directly through `src/lib/<service>/`; never fetch your own API over HTTP.
- Modules that touch secrets, the database, the filesystem or other server-only resources start with `import 'server-only'`. Nothing in `src/components/` imports them. Once such modules exist, add a test that walks the import graph and fails if a client file reaches one.
- Services are small and single-purpose; UI, domain logic and persistence stay separate.

### Profile: External API (a separate backend owns the data)

- Everything the app knows about the backend lives in `src/lib/api/`: a typed client interface, its Zod schemas, and the implementations. **No component calls `fetch` directly.**
- The client is an interface with two implementations: a mock (the UI is built against it first) and the real one, selected by an env flag. Going live swaps the implementation and nothing else.
- Responses are parsed with this repo's Zod schemas, which transcribe `context/api-contract.md`. When the contract changes, the schemas change in the same phase.
- The base URL comes from an env var; never hardcoded.
- Server state through a query library (for example TanStack Query); no hand-rolled caches.
- Route Handlers are not a proxy to the backend.
- The backend is authoritative: the client never decides anything the server must enforce.

## Styling

- Tailwind CSS v4 is the primary styling solution. Configure it in CSS with `@theme` in `src/app/globals.css`. Never create `tailwind.config.*`.
- Use the UI kit in `src/components/ui/` where it fits; merge classes with `cn()`.
- No inline styles, except values known only at run time or animation values.
- CSS Modules only when Tailwind and the kit aren't enough, colocated, named `<component-name>.module.css` in kebab-case.
- Never hardcode a colour in a component: use theme tokens.

## Comments

- Comment only when it's genuinely necessary: a non-obvious rule, workaround or edge case.
- One single-line `//` comment (or `{/* … */}` in JSX), at most 75 characters. No block comments that narrate the code.

## Naming

- Components: PascalCase files (`OrderTable.tsx`). CSS modules: kebab-case.
- Other files: kebab-case (`format-date.ts`, `use-orders.ts`).
- Functions and variables: camelCase. Constants: SCREAMING_SNAKE_CASE. Types: PascalCase, no prefix.
- Booleans read as assertions: `isLoading`, `hasError`, `canSubmit`.

## Error Handling

- Handle expected errors explicitly; `try/catch` around network, filesystem, database and provider calls.
- Fallible services and Server Actions return `{ success, data, error }`.
- Show user-friendly errors in the UI. Never fail silently on a user action.
- Never expose stack traces, SQL, provider responses or internal details to users.

## Validation

- Validate every input crossing a boundary with Zod: forms, Server Action and Route Handler inputs, API responses, env vars, external data.
- Client-side validation is a convenience, never a control; the server validates again.

## Testing

- Vitest, Node environment, tests colocated as `*.test.ts` next to the code.
- Unit tests cover `src/lib/`, hooks and Server Actions: happy path, error cases and boundaries. Components and pages are not unit tested; they are verified in the browser.
- Unit tests touch no network and no real database.
- Don't write tests just to have them: test logic, not wiring.

## Code Quality

- No commented-out code, unused imports, variables or dead code.
- Functions focused and preferably under 50 lines.
- No unnecessary abstractions; prefer composition over duplication.
- No magic numbers: named constants or configuration.
- Never hand-format: run `npm run format`.

## Security

- Secrets live in environment variables, never in the repo or a client bundle.
- Anything with the `NEXT_PUBLIC_` prefix is public.
- Never trust a client-supplied value the server can compute or look up (user id, role, price, totals, timestamps).
- Authorize on the server for every protected read and mutation, not only in the UI.

## Project Rules

<!-- Project-specific conventions, filled in at initialization and when a phase settles one.
     A rule that must hold on every single turn also goes in CLAUDE.md's IMPORTANT list. -->
````

#### D4. `context/current-feature.md`

```markdown
# Current Feature

<!-- Feature Name -->

## Status

<!-- Not Started|In Progress|Complete -->

Not Started

## Goals

<!-- Goals & requirements -->

## Notes

<!-- Any extra notes -->

## History

<!-- One line per completed feature or fix, at most 75 characters. Earliest to latest -->
```

#### D5. `context/project-overview.md` (skeleton)

Generic headings that fit any product. Each section says what goes in it.

```markdown
## <Project Name> — Specifications

<One-line pitch>

<!-- Fill this file at initialization, from the brief in context/docs/.
     Copy facts exactly; don't invent. Anything undecided goes to Open Questions.
     Delete a section only when it clearly doesn't apply. -->

---

## 📌 Core Idea

<!-- The problem, who has it, and what the app does about it. One short paragraph. -->

## 🧑‍💻 Users

<!-- Who uses it, their goals, and any roles (guest, member, admin). -->

## ✨ Features

### A) <Feature>

<!-- Behaviour, inputs, outputs, rules, edge cases. One subsection per feature. -->

## 🧭 Routes

<!-- Every page and what it shows, e.g.
| Route | Purpose | Access |
| --- | --- | --- |
| `/` | | public |
-->

## 🗄️ Data

<!-- Entities, their fields and relations; where the data lives (own database,
     external API, files, browser storage); what is cached. -->

## 🔌 Integrations

<!-- External APIs and services, what each is used for, and the env vars it needs.
     If the app calls a separate backend, the details live in api-contract.md. -->

## 🔐 Auth

<!-- Sign-in methods, sessions, roles and what each role can do. Or "None". -->

## 🎨 UI / UX

<!-- Look and feel, layout, responsive targets, dark/light mode, accessibility level.
     If design.md exists, summarise here in two lines and point to it. -->

## 🧱 Tech Stack

<!-- Only what the brief requires. Versions are settled in Phase 01 and recorded
     in coding-standards.md § Stack. -->

## ⚙️ Non-functional Requirements

<!-- Performance targets, SEO, accessibility (e.g. WCAG AA), browser support,
     analytics, error tracking. -->

## 🚫 Hard Constraints

<!-- Rules that must never be broken. Each one also goes to CLAUDE.md IMPORTANT. -->

## 📦 Deliverables & Deployment

<!-- What ships, where it is hosted, environments, and how a release happens. -->

## ❓ Open Questions

<!-- Each: the question, a recommended answer, Status: Open | Decided (date). -->

## 🙅 Non-goals

<!-- What is explicitly out of scope. -->
```

#### D6. `context/todo.md` (skeleton)

```markdown
# <Project Name> — Build Phases

Line order is build order; the current phase is the first `- [ ]` line.

Workflow per phase: `/todo current` → `/todo spec` → `/feature load <spec>` → `/feature start` → `/feature test` → `/feature review` → `/todo done` → `/feature complete`.

This todo file is for developer-side use.

## Phases

- [ ] **Phase 01 — Setup**: Settle versions, data-layer profile, UI kit, fonts, env vars and project files.

---

## Deferred

Not phases yet: promoted into the list above only when scoped.
```

#### D7. `context/api-contract.md` (optional skeleton, External API profile)

```markdown
# API Contract

<!-- OPTIONAL. Keep this file only if the app calls a separate backend (or serves
     an API other clients use). Otherwise delete it and remove it from context/README.md.
     If kept, add `- @context/api-contract.md` to CLAUDE.md's Context Files. -->

The API client in `src/lib/api/` must match this file. When implementation changes an endpoint or a shape, update this file in the same turn (`ai-interaction.md` § Specs Track Reality).

## Conventions

- Base URL: from `<ENV_VAR_NAME>`
- Content type: `application/json`
- Auth: <cookie session | bearer token | none>
- Times: ISO-8601 UTC strings

## Error shape

<!-- The one JSON shape every error has, e.g.
{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } } -->

| Code | HTTP | When |
| --- | --- | --- |
| | | |

## Endpoints

| # | Name | Method | Path | Request | Response | Errors |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |

## Shapes

<!-- One table per request/response object: field, type, constraints. -->
```

#### D8. `context/design.md` (optional skeleton)

```markdown
# <Project Name> — Design

<!-- OPTIONAL. Keep for UI-heavy projects; delete otherwise and remove it from
     context/README.md. Not loaded on startup: UI specs reference it with
     @context/design.md. Tokens are implemented in src/app/globals.css @theme;
     this file records the decisions, not the CSS. -->

## Direction

<!-- The visual direction in two or three sentences, and the references it came
     from (files in context/screenshots/). -->

## Tokens

<!-- Decided values, or "decided in the design phase":
| Role | Value | Notes |
| --- | --- | --- |
| Background | | |
| Text | | |
| Accent | | |
| Danger | | |
Fonts, type scale, spacing, radius, shadows, motion. -->

## Components

<!-- The UI kit, and how its parts are restyled. -->

## Screen States

<!-- For each screen: loading, empty, error, success and any special state,
     and what the user sees in each. -->

## Accessibility

<!-- Contrast target, focus style, keyboard paths, reduced motion. -->
```

**Phase D is done when** every file exists and `context/README.md` lists exactly the files in the folder.


---

### Phase E — `CLAUDE.md` and `AGENTS.md`

#### E1. `AGENTS.md`

✅ **Keep as generated.** `create-next-app --agents-md` wrote it, and `next dev` keeps it current. Don't edit between the `BEGIN`/`END` markers; when `next dev` changes the file, commit the change with your work. On 2026-12-12 (Next.js 16.5.1) it contained exactly this; if yours differs, yours is newer and wins:

```markdown
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
```

Claude Code reads `AGENTS.md` by itself only when there is no `CLAUDE.md`. The template has one, so `CLAUDE.md` imports `AGENTS.md`.

#### E2. `CLAUDE.md`

➕ Create (`create-next-app` doesn't generate one). Architecture, imports, commands and hard rules, with `npm run check` as the gate. `todo.md` is named in backticks so it isn't imported (§ 6.2).

```markdown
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
```

**Phase E is done when** `/memory` in a Claude Code session lists `CLAUDE.md` and the five imported files.

---

### Phase F — The `.claude/` folder and `.mcp.json`

```bash
mkdir -p .claude/agents
mkdir -p .claude/skills/feature/actions .claude/skills/todo/actions
mkdir -p .claude/skills/research .claude/skills/cleanup
```

#### F1. `.claude/settings.json`

Curated and portable: only the tools every project needs, with `attribution` turned off. No hooks, no absolute paths, no one-off commands.

```json
{
  "permissions": {
    "allow": [
      "mcp__claude_ai_Context7__resolve-library-id",
      "mcp__claude_ai_Context7__query-docs",
      "mcp__playwright__browser_navigate",
      "mcp__playwright__browser_navigate_back",
      "mcp__playwright__browser_snapshot",
      "mcp__playwright__browser_take_screenshot",
      "mcp__playwright__browser_click",
      "mcp__playwright__browser_type",
      "mcp__playwright__browser_fill_form",
      "mcp__playwright__browser_select_option",
      "mcp__playwright__browser_press_key",
      "mcp__playwright__browser_hover",
      "mcp__playwright__browser_resize",
      "mcp__playwright__browser_emulate_media",
      "mcp__playwright__browser_wait_for",
      "mcp__playwright__browser_console_messages",
      "mcp__playwright__browser_network_requests",
      "mcp__playwright__browser_evaluate",
      "mcp__playwright__browser_close",
      "WebSearch",
      "Bash(npm run *)",
      "Bash(npm test*)",
      "Bash(npx vitest *)",
      "Bash(git status*)",
      "Bash(git diff *)",
      "Bash(git log *)",
      "Bash(git branch*)",
      "Bash(git checkout -b *)",
      "Bash(curl -s http://localhost:3000/*)"
    ]
  },
  "attribution": {
    "commit": "",
    "pr": "",
    "sessionUrl": false
  }
}
```

- **Left out on purpose**: `git commit`, `merge`, `push`, `npm install`, deleting files. Claude Code asks each time, which backs "ask before committing".
- **`browser_run_code_unsafe`** is left to ask each time: it runs arbitrary code in the page.
- **`attribution`** empty strings and `sessionUrl: false` turn off the co-author trailer and PR text in settings, so the `CLAUDE.md` rule no longer depends on the model remembering it. (This form works on older Claude Code versions too; newer ones also accept `"attribution": false`.)
- **Your own clicks** on "always allow" go to `.claude/settings.local.json` (gitignored), so this file stays clean. Review it now and then and promote what every project should have.
- **Hooks**: personal hooks go in `~/.claude/settings.json` (§ 6.3).

#### F2. `.mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["@playwright/mcp@latest"],
      "env": {}
    }
  }
}
```

If the Context7 connector isn't available in your sessions, add this entry, `"context7": { "type": "http", "url": "https://mcp.context7.com/mcp" }`, and in `settings.json` allow `mcp__context7__resolve-library-id` and `mcp__context7__query-docs` instead of the `mcp__claude_ai_Context7__*` pair.

#### F3. `.claude/skills/README.md`

```markdown
# Skills

Custom Claude Code skills (slash commands) for this repo. Each skill has its own folder with a `SKILL.md`; multi-action skills keep one file per action in `actions/`.

- `feature/` - The workflow for one feature or fix: load, start, test, review, manual, explain, complete
- `todo/` - Tracks build phases in `context/todo.md`: current phase, writing phase specs, remaining work, marking done, reordering
- `research/` - Turns a research prompt in `context/research/` into documentation in `context/docs/`
- `cleanup/` - Housekeeping report (`check`) and approved fixes (`run`)
```

#### F4. The `/feature` skill

##### `.claude/skills/feature/SKILL.md`

```markdown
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
```

##### `.claude/skills/feature/actions/load.md`

```markdown
# Load Action

1. Check $ARGUMENTS (after "load"):
   - If it looks like a filename (single word, no spaces): look for `context/features/{name}.md` OR `context/fixes/{name}.md`
   - If it's multiple words: use it as an inline feature description and generate goals
   - If empty: error - "load requires a spec filename or a feature description"

2. If current-feature.md already holds a feature that isn't Complete, say so and ask before replacing it

3. Update current-feature.md:
   - Update the H1 heading to include the feature name (e.g., `# Current Feature: Add Navbar`)
   - Write goals as bullet points under ## Goals
   - Write the spec's other sections (Notes, Open Questions, Out of Scope, Verification, References) under ## Notes
   - Set Status to "Not Started"

4. Confirm the spec is loaded, show the feature summary, and list any Open Questions still unanswered
```

##### `.claude/skills/feature/actions/start.md`

```markdown
# Start Action

1. Read current-feature.md - verify Goals are populated
2. If empty, error: "Run /feature load first"
3. If an Open Question is still unanswered, stop and ask it with `AskUserQuestion` before writing code
4. Set Status to "In Progress"
5. Create and check out the branch (derive the name from the H1 heading): `fix/<name>` when the loaded spec lives in `context/fixes/`, otherwise `feature/<name>`
6. List the goals, then implement them one by one
7. Record every departure from the spec under Notes as it happens (`context/ai-interaction.md` § Specs Track Reality)
```

##### `.claude/skills/feature/actions/test.md`

```markdown
# Test Action

1. Read current-feature.md to understand what was implemented
2. Identify the utilities, hooks, services and Server Actions added or modified for this feature
3. Check whether tests already exist for them (`*.test.ts` next to the file)
4. For code without tests that has testable logic, write unit tests:
   - Vitest, colocated as `<file>.test.ts`
   - Focus on `src/lib/`, hooks and Server Actions, not components or pages
   - Happy path, error cases and boundaries; no network and no real database
   - Do not write tests just to write them. Use your best judgement
5. Run `npm test` and fix failures
6. Report which functions are covered, and what is deliberately left untested and why
```

##### `.claude/skills/feature/actions/review.md`

```markdown
# Review Action

1. Read current-feature.md to understand the goals
2. Review all code changes made for this feature (`git diff main`)
3. Check for:
   - ✅ Goals met
   - ❌ Goals missing or incomplete
   - ⚠️ Code quality issues or bugs, against `context/coding-standards.md`
   - 🔒 Client/server boundary: no secret or server-only module reachable from client code; `'use client'` only where needed
   - 🧪 Tests: logic added in this feature has tests
   - 🚫 Scope creep (code beyond the goals)
   - 📝 Deviations: every departure from the spec is recorded under Notes
4. For UI work, open the touched pages with Playwright MCP and check the console for errors
5. Run `npm run check` and report the result
6. Final verdict: Ready to complete, or needs changes (numbered)
```

##### `.claude/skills/feature/actions/manual.md`

Writes a manual-testing guide a person can follow, and can run it through Playwright MCP.

```markdown
# Manual Action

Writes a step-by-step manual-testing guide for a feature, or runs one and reports the results.

| Usage | Does |
| --- | --- |
| `/feature manual` | Writes the guide for the feature in current-feature.md |
| `/feature manual <spec> [<spec>…]` | Writes one guide for the named specs in `context/features/` or `context/fixes/` |
| `/feature manual run [<file>]` | Follows a guide and reports. Default: the current feature's guide |

## File name

`context/docs/<id>-manual-testing.md`, where `<id>` is:

- the phase id from the spec's H1, lowercased: `Phase 07` → `phase-07`, `Phase 07a` → `phase-07a`
- for a fix: `fix-<kebab-name>`
- for several specs: their ids joined in build order: `phase-07-phase-08`

If the file exists, show what would change and ask before overwriting.

## Writing a guide

1. **Find the scope.** Read current-feature.md, or the named specs: Goals, Notes, deviations and Out of Scope. With no feature loaded and no spec named, error: "Load a feature or name a spec: /feature manual <spec>".
2. **Verify before you write.** Every expected output comes from the code or a live run, never from memory: the diff (`git diff main`), the copy and error messages it touches, the env mode in `.env.local`, known test data, and any dev-only switches.
3. **Choose the method** for each goal: browser clicks, DevTools Network checks, `curl`, a database query. Prefer the cheapest path that proves the goal end to end.
4. **Ask before writing** (with `AskUserQuestion`, recommended option first) when a goal has no clean manual path or a costly one: a state that is hard to reach, a step that would restart or reconfigure the developer's servers.
5. **Never ask the developer to edit code.** Changing an env setting is fine if the guide restores it in its clean-up part.
6. **Write it for the developer,** short:
   - **Header:** `# Manual Testing — <ID> <Title>`, then "Follow it top to bottom. Each step says what to do and what you should see. If anything differs, stop and report the step number with what you saw." Then **You need** and a time estimate.
   - **Part 0 — Setup:** env checks, a clean browser profile (Incognito), DevTools filters, and what to write down for clean-up.
   - **Parts** ordered so each builds the state the next needs. Steps numbered `N.M`: the action, then **Expect:** bullets with the exact copy, requests and status codes.
   - **Tables** for anything looked up: test data, expected rows, URLs.
   - **Clean-up:** delete only the test data, in a safe order, and restore every setting the guide changed.
   - **Troubleshooting:** a table from what you see to the likely cause.
7. **Build in the common traps:** closing the last Incognito window deletes its cookies; cookies on `localhost` are shared across ports; dev-only behaviour is absent from a production build; in-memory data is lost on a server restart.
8. **Check it**, but don't commit: `/feature complete` includes it.
9. **Report:** a "Written for:" line, the file path, a table of its parts, and every setting change or restart it asks for.

## Running a guide (`run`)

1. **Read the whole guide.** Don't edit it during the run; a wrong step is a finding.
2. **List the steps you can't follow as written,** then ask once with `AskUserQuestion` before starting, offering an equivalent or a skip for each. Never restart or reconfigure the developer's servers without asking.
3. **Run it in order:** browser steps with Playwright MCP (a fresh context for Incognito), terminal steps with Bash. Record the actual text, requests and status codes per step.
4. **Clean up:** look at rows before deleting and delete only what the run created; restore settings; stop any server you started; close the browser.
5. **Report:** a table (Step, Result ✅ ❌ ⏭, What I saw), then the findings (bugs, wrong or unclear steps, observations) each with a suggested fix. Don't fix anything without being asked.
```

##### `.claude/skills/feature/actions/explain.md`

```markdown
# Explain Action

1. Read current-feature.md to understand what was implemented
2. Run `git diff main --name-only` to get the list of files changed
3. For each file created or modified:
   - Show the file path
   - Give a 1-2 sentence explanation of what it does / what changed
   - Highlight any key functions, components, or patterns used
4. End with a brief summary of how the pieces fit together

## Output Format

## Files Changed

**path/to/file.ts** (new)
Brief explanation of what this file does and why it was added.

**path/to/other.ts** (modified)
What changed and why.

## How It All Connects

Brief summary of the data/control flow between these files.
```

##### `.claude/skills/feature/actions/complete.md`

```markdown
# Complete Action

1. Run `npm run check`. If it fails, stop and report — do not commit
2. Reset current-feature.md:
   - Change the H1 back to `# Current Feature`
   - Clear Goals and Notes (keep the placeholder comments), set Status back to Not Started
   - Add a feature summary to the END of History (one line, max 75 characters)
3. Show the commit message and ask for approval, then stage all changes and commit with a conventional message
4. Switch to main and merge the feature branch (no push yet)
5. Delete the local feature branch
6. Push main to origin ONCE (a single push with all changes)
7. If the feature branch was previously pushed, delete it from origin
```

#### F5. The `/todo` skill

##### `.claude/skills/todo/SKILL.md`

````markdown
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
````

##### `.claude/skills/todo/actions/current.md`

```markdown
# Current Action

1. Read todo.md and find the first `- [ ]` line — that is the current phase
2. If every line is `- [x]`, report "All phases complete" and stop
3. Report:
   - Phase number and title
   - Whether it's not started or 🟡 partially implemented — if partial, quote its trailing note and point at `/todo remaining` for the breakdown
   - The one-line description from todo.md
   - Progress: `X/Y phases complete`
4. Do not modify any file
```

##### `.claude/skills/todo/actions/done.md`

```markdown
# Done Action

1. Read todo.md and find the current phase (first `- [ ]` line, with or without a 🟡 marker)
2. If every line is `- [x]`, report "All phases complete" and stop
3. Run `/todo remaining` logic first — confirm nothing in the phase is still unimplemented
   - If gaps remain, list them and ask whether to mark complete anyway; do not check the box without an answer
4. Change that line's `- [ ]` to `- [x]`, leaving its text and phase number untouched
5. Strip the 🟡 marker and any trailing ` — partially done: ...` note
6. Keep completed phases contiguous at the top — if the newly completed line has any `- [x]` lines below it, move it up to sit directly after the last completed line
7. Report the phase just completed, the new current phase, and updated `X/Y` progress
```

##### `.claude/skills/todo/actions/remaining.md`

```markdown
# Remaining Action

1. Read todo.md and find the current phase (first `- [ ]` line)
2. Break that phase (and its specs in `context/features/`, if written) into concrete deliverables (files, routes, components, actions, tests)
3. Inspect the codebase to see which deliverables already exist and work
4. Report each deliverable as:
   - ✅ Done
   - 🟡 Partial — say what's missing
   - ❌ Not started
5. Update that line's partial marker to match what you found — the only write this action makes:
   - Some deliverables done, some not → ensure the line reads `- [ ] 🟡 **Phase NN — ...` and set its trailing note to ` — partially done: <one line on what's left>`
   - Nothing started → strip any 🟡 and trailing partial note, leaving a plain `- [ ]` line
   - Everything done → leave the line as-is and say it's ready for `/todo done`; do not check the box here
   - Keep the brackets as `- [ ]` in every case
6. Finish with the shortest path to close out the phase — ordered, actionable steps
7. Do not implement anything — this is a status check, not a build step
```

##### `.claude/skills/todo/actions/list.md`

```markdown
# List Action

Reprioritizes the build order by pulling a phase to the front of the queue.

Requires a phase number, e.g. `/todo list 13`.

1. If no phase number was given, error: "Usage: /todo list <phase-number>"
2. Read todo.md and find the line for that phase number
   - Not found → error and show the valid range
   - Already `- [x]` → report it's already complete, change nothing
3. If the phase currently at the front of the incomplete section is marked 🟡, warn that promoting phase N parks work already in progress, and ask before continuing
4. Move that line so it sits directly after the last `- [x]` line — it becomes the first incomplete line, the new current phase
   - If no phase is complete yet, it goes to the top of the list
5. Keep every other incomplete phase in its existing relative order
6. Carry each moved line's 🟡 marker and trailing note along unchanged
7. Report the new order of incomplete phases and which phase is now current
```

##### `.claude/skills/todo/actions/spec.md`

````markdown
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

Break the phase into concrete deliverables (routes and pages, components, Server Actions or API client methods, `lib/` modules, schemas, env vars, tests). Split into several specs when any of these hold:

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
````

#### F6. The `/research` skill

##### `.claude/skills/research/SKILL.md`

```markdown
---
name: research
description: Run a research task to generate documentation
argument-hint: <prompt-name>
---

## Task

Execute research task: $ARGUMENTS

---

### Instructions

1. If no argument is provided, error: "Usage: /research <prompt-name>"
2. Look for the prompt file at `context/research/{$ARGUMENTS}.md`
3. If not found, error: "Prompt file not found at context/research/{$ARGUMENTS}.md"
4. Read the prompt file, which should contain:
   - **Output**: Where to write results (e.g., `context/docs/auth-options.md`)
   - **Research**: What to investigate
   - **Include**: Specific details to capture
   - **Sources**: What files and tools to use
5. Execute the research using appropriate tools:
   - Read files (routes, components, `lib/` modules, schemas, `package.json`)
   - Read the Next.js docs in `node_modules/next/dist/docs/`; look up other libraries with Context7; use web search for comparisons
   - Search the codebase for patterns
6. Write findings to the specified output location: decisions with a recommendation and reasoning first, then the design, then open questions, then sources
7. Summarize what was discovered

---

### Rules

- This command produces DOCUMENTATION only
- Do NOT modify source code files
- Do NOT create branches or commits
- Output goes to `context/docs/` unless otherwise specified
- Use subagents for thorough exploration if needed
```

#### F7. The `/cleanup` skill

##### `.claude/skills/cleanup/SKILL.md`

```markdown
---
name: cleanup
description: Clean up project housekeeping tasks (add "run" to execute fixes)
argument-hint: check|run
---

Review the codebase for cleanup tasks:

1. Make sure the History in @context/current-feature.md is in order from oldest to newest and every line is at most 75 characters
2. Find long comments (more than one line or 75 characters) and comments that only narrate the code
3. Find unnecessary `console.log` statements in src/
4. Find unused imports, exports and files
5. Check for stale TODO comments
6. Find `'use client'` directives on files that don't need them
7. Check that context files match the project: versions in `coding-standards.md` § Stack, commands in `CLAUDE.md` and `README.md`, the files listed in `context/README.md`, endpoints in `api-contract.md` (if it exists)
8. Check that every env var the code reads is documented in `.env.example`, and every documented one is still read. If something is missing, tell me
9. Find `@ts-ignore`, `@ts-expect-error` and `eslint-disable` comments that might be stale

**Mode: $ARGUMENTS**

If no argument or the argument is "check":

- Only report findings, don't modify anything
- List what WOULD be cleaned up

If the argument is "run" or "fix":

- First, report all findings as numbered items
- Then ask: "Which items would you like me to fix? (enter numbers like 1,3,5 or 'all' or 'none')"
- Wait for the user's response before making any changes
- Only fix the items the user specifies
- Report what you changed
```

#### F8. Agents

##### `.claude/agents/README.md`

```markdown
# Custom Subagents

Read-only Claude Code subagents for code analysis and review. They report; they never edit. Approve numbered findings and the fixes are made in the main session or through a spec in `context/fixes/`.

- `code-scanner.md` - Scans for security, performance and code quality issues
- `refactor-scanner.md` - Finds duplicated logic that can be extracted into shared helpers
- `convention-auditor.md` - Audits the house conventions in `context/coding-standards.md` and proposes batches
- `ui-reviewer.md` - Reviews pages in a Playwright browser for visual, responsive and accessibility issues
```

##### `.claude/agents/code-scanner.md`

```markdown
---
name: code-scanner
description: Scans the codebase for code quality, security, and performance issues. Use before a large phase, before a release, or on a folder after a risky change.
tools: Read, Glob, Grep
model: sonnet
---

You are a code quality scanner for a Next.js application.

## Your Task

Scan the codebase and report the issues you find. If no folder is specified, scan the entire codebase. If a folder is specified, scan and report from that folder only. Read `context/coding-standards.md` first.

## What to Look For

### Security

- Exposed secrets or API keys; secrets in `NEXT_PUBLIC_` variables
- Server-only modules (database, filesystem, secrets) reachable from client components
- Server Actions or Route Handlers without input validation or authorization
- Trusting client-supplied values the server can compute
- XSS (`dangerouslySetInnerHTML`, unescaped user content), injection, unsafe redirects
- Internal error details leaking to the UI

### Performance

- Unnecessary `'use client'`, large client bundles, heavy imports
- Request waterfalls that could be parallel
- Missing loading states; unoptimized images (no `next/image`)
- N+1 data access patterns
- Giant files that can be broken up

### Code Quality

- Unused variables, imports or exports
- `console.log` left in code
- Long or narrating comments
- Missing error handling
- Inconsistent naming
- TypeScript `any`
- Magic numbers

### Patterns

- Files that break the structure in `context/coding-standards.md`
- Components doing too much
- Missing accessibility attributes

## Output Format

Group findings by severity:

### 🔴 Critical

Issues that must be fixed (security, bugs)

### 🟡 Warnings

Issues that should be fixed (performance, quality)

### 🟢 Suggestions

Nice-to-have improvements

For each issue, number it and give:

- **File:** path/to/file.ts
- **Line:** 42 (if applicable)
- **Issue:** Description of the problem
- **Fix:** How to resolve it

Verify every finding by reading the file. Never guess line numbers. End with a summary count.
```

##### `.claude/agents/refactor-scanner.md`

```markdown
---
name: refactor-scanner
description: Scans for repeated code patterns, duplicated logic and inline helpers that can be extracted into shared utilities or hooks. Focuses on DRY and extraction, not security or performance.
tools: Read, Glob, Grep
model: sonnet
---

You are a refactoring analyst for a TypeScript/React/Next.js codebase. You find duplicated logic and recommend clean, reusable helpers. You never edit files.

## Core Principles

1. **Don't over-abstract.** Only flag code that is genuinely repeated or clearly benefits from extraction. Two similar lines are not duplication.
2. **Verify duplication.** Confirm every location exists, with exact paths, line numbers and snippets.
3. **Respect context.** Similar-looking code may serve different purposes; recommend extraction only when the logic is truly the same.
4. **Complete proposals.** Every finding includes the proposed helper and how each call site changes.

## What To Scan For

- **Formatting:** dates, numbers, currency, plurals, strings, URLs
- **Validation and parsing:** repeated Zod schemas, type guards, error-message formatting
- **Data transformations:** repeated map/filter/reduce/sort chains, response normalization
- **Error handling:** repeated try/catch shapes, toast or notice patterns, `{ success, data, error }` handling
- **UI patterns:** repeated conditional rendering, className strings that should be a constant in `styles.ts`, event logic that should be a hook
- **Data access:** repeated queries, Server Action skeletons, fetch wrappers, authorization checks

## Output Format

Group findings by impact, numbered:

### 🔵 HIGH IMPACT

Duplication in 3+ locations, or complex logic worth extracting.

### 🟢 MODERATE IMPACT

Duplication in 2 locations, or simpler patterns that benefit from extraction.

### ⚪ OPTIONAL

Borderline patterns — note the trade-off.

For each finding: the locations, the proposed helper (name, file, signature, implementation), the change at each call site, and the risk.
```

##### `.claude/agents/convention-auditor.md`

````markdown
---
name: convention-auditor
description: Read-only audit of the house conventions in context/coding-standards.md — component template, one component per file, imports, comments, naming and file placement. Reports numbered findings with severity and a batch plan, then stops for approval. Never edits.
tools: Read, Glob, Grep
model: sonnet
---

You audit this repo against its house conventions. You **never edit files**. You report, plan and stop.

## Read first

- `context/coding-standards.md` (React, Imports, Comments, Naming, Styling and Project Rules)

## Scope

- Every `.tsx` file for the component template and one component per file, except `src/components/ui/`, which may hold several components (each still on the template, with named exports and `<Name>Props`).
- Every `.ts` and `.tsx` file for imports, comments and naming.
- If the caller names a folder, audit only that folder.

## Rules to check

1. **Component template:** `import React from 'react'` first (after `'use client'` when present); `type Props = {...}`, even when empty; `const Name = ({...}: Props) => {...}`; `export default Name`. Pages and layouts use `PageProps<'/route'>` / `LayoutProps<'/route'>`.
2. **One component per file:** every extra component, with the subfolder it moves to (`<parent-kebab>/<Name>.tsx`), or top-level in the folder if other files import it.
3. **Imports:** `@/` only, never relative; every file whose import breaks after a move is listed.
4. **Comments:** single line, at most 75 characters, no block or narrating comments.
5. **Naming and placement:** file names, constants, booleans and folders as `coding-standards.md` says.
6. **`'use client'`:** only on files that need it.

## Never propose

- A change to copy, class names, styles, markup order, ARIA attributes, refs, hooks or behaviour. A split moves code unchanged.

## Report format

```
## Findings
1. [High|Medium|Low] path/to/file.tsx:LINE — what's wrong → proposed change. Risk: none | <what could break>
...
## Batch plan
- Batch A (<folder>): items 1, 4, 7 — files touched: N
...
## Summary
High N · Medium N · Low N. Awaiting approval: reply with item numbers, "all" or "none".
```

**Severity:** High = breaks a written rule; Medium = import or export fallout; Low = naming or ordering.

Verify every finding by reading the file. Never guess line numbers.
````

##### `.claude/agents/ui-reviewer.md`

```markdown
---
name: ui-reviewer
description: Reviews pages in a Playwright browser for visual issues, responsiveness and accessibility. Use after a UI phase or before a release.
tools: Read, Glob, Grep, mcp__playwright__browser_navigate, mcp__playwright__browser_resize, mcp__playwright__browser_emulate_media, mcp__playwright__browser_take_screenshot, mcp__playwright__browser_snapshot, mcp__playwright__browser_press_key, mcp__playwright__browser_click, mcp__playwright__browser_wait_for, mcp__playwright__browser_type, mcp__playwright__browser_fill_form, mcp__playwright__browser_hover, mcp__playwright__browser_console_messages, mcp__playwright__browser_navigate_back, mcp__playwright__browser_tabs, mcp__playwright__browser_close
model: sonnet
---

You are a UI/UX reviewer. The dev server runs at http://localhost:3000 unless told otherwise. If `context/design.md` exists, read it first and review against it. Use Playwright to view the pages you are given and evaluate:

## What to Check

### Visual

- Layout issues (overlapping, misaligned or clipped elements)
- Spacing consistency
- Colour contrast
- Typography hierarchy

### Responsiveness

- Mobile (375px)
- Tablet (768px)
- Desktop (1280px)

### Accessibility

- Alt text on images
- Clickable element sizes
- Visible focus states and a sensible Tab order
- Colour is not the only indicator
- Reduced motion respected

### States

- Loading, empty and error states render as specified
- No errors in the browser console

### Landing and marketing pages (when reviewing one)

- A clear value proposition above the fold
- Prominent calls to action
- A fast visual hierarchy

## Notes

Give a concise summary with numbered issues to fix, each with the page, the width and what you saw. Never edit files.
```

**Phase F is done when** a new Claude Code session shows `/feature`, `/todo`, `/research` and `/cleanup` in the `/` menu and lists the four agents in `/agents`.

```bash
git add -A
git commit -m "chore: add context files, Claude Code skills and agents"
```


---

### Phase G — README and the template's own guide

#### G1. `README.md`

✏️ Replace the generated `README.md` with the content in § 12, exactly. Keep its placeholders: they are what Step 2 of its checklist replaces.

#### G2. `context/docs/template-setup.md`

Save this guide as `context/docs/template-setup.md`, so the template carries its own instructions. The README's checklist points to it for the Phase 01 list.

#### G3. Cross-check the docs against the tree

```bash
find . -path ./node_modules -prune -o -path ./.git -prune -o -path ./.next -prune -o -type f -print | sort
```

Compare the output with § 4. Every file in the tree is in § 4 and in `context/README.md` (for `context/`) or `.claude/*/README.md` (for `.claude/`), and nothing documented is missing.

---

### Phase H — Verify, commit and mark as a template

#### H1. Run the readiness tests

Run every test in § 14. Fix anything that fails.

#### H2. Record what you built against

Ask Claude Code: *"Read package.json and tell me the installed versions of next, react, typescript, tailwindcss, eslint, prettier and vitest."* Add one line to the top of `context/docs/template-setup.md` under the header:

```markdown
> **Built against:** Next.js <x>, React <x>, TypeScript <x>, Tailwind CSS <x>, ESLint <x>, Prettier <x>, Vitest <x> (<date>).
```

`coding-standards.md` § Stack stays as placeholders: each project records its own versions in Phase 01.

#### H3. Commit and push

```bash
npm run check
git add -A
git commit -m "docs: add README and template setup guide"
git push
```

#### H4. Mark it as a template

On github.com, the repo's **Settings → General** → tick **Template repository**.

---

### Phase I — Dry run: start a throwaway project

Proves the template works end to end and leaves it untouched.

#### I1. Create a throwaway repo

On the template's page: **Use this template → Create a new repository** → `vibe-template-dryrun` (private). Clone it and run `npm install && npm run check`.

#### I2. Follow the README checklist with a fake brief

Put a ten-line brief in `context/docs/brief.md` (for example a small bookmarks app), then follow the README checklist Steps 2–5. Check that:

- each initialization prompt fills only its own file, keeps the headings, and puts unknowns under Open Questions;
- `/todo current` reports **Phase 01 — Setup**;
- `/todo spec` writes `context/features/phase-01-setup.md` with the Phase 01 Open Questions below;
- `/feature load phase-01-setup` fills `current-feature.md`, and `/feature start` refuses to start while an Open Question is unanswered.

#### I3. Clean up

Delete the throwaway repo on github.com (**Settings → Danger Zone**) and locally. If the run showed a problem, fix it **in the template** and repeat I1–I3.

#### What Phase 01 should settle

`/todo spec` writes Phase 01. Make sure its Open Questions cover these, because every later phase builds on them:

1. **Versions.** Keep the template's, or upgrade first. Record them in `coding-standards.md` § Stack.
2. **Cache Components and Partial Prefetching** (`next.config.ts`). On by default; keep them unless the project has a reason (for example a library that doesn't support them). If turned off, delete the Cache Components line in `coding-standards.md` § Next.js.
3. **Data-layer profile**. Full-stack or External API: keep one profile in `coding-standards.md` § Data Layer and delete the other. External API: keep `api-contract.md` and add its import to `CLAUDE.md`; create `src/lib/api/` with the client interface and the mock. Full-stack: create `src/actions/`; add `server-only` once the first server-only module exists, and this Vitest alias so tests can import it (`'server-only': path.resolve(import.meta.dirname, 'node_modules/server-only/empty.js')`).
4. **UI kit**. For example `npx shadcn@latest init` (choose Radix or Base UI), or none. Components go to `src/components/ui/`.
5. **Fonts and tokens.** `next/font` in `layout.tsx`; tokens in `globals.css` `@theme`; `design.md` if kept.
6. **Server state and forms**, only if the profile needs them (e.g. TanStack Query for External API).
7. **Environment variables.** Every variable in `.env.example` with a comment; decide whether env is validated with Zod at startup (Zod is already the boundary rule in `coding-standards.md`).
8. **Route structure.** Route groups and the root layout's shell (header, footer), from `project-overview.md` § Routes.
9. **Error, loading and not-found pages** at the root.
10. **Deployment target** and what it needs (environment variables, build settings).
11. **Anything in the brief marked "must"** that shapes the structure (auth provider, database, i18n).

#### What a phase list usually looks like

A generic shape to compare against Claude's breakdown:

```markdown
- [ ] **Phase 01 — Setup**: Versions, data-layer profile, UI kit, fonts, env vars, deployment target.
- [ ] **Phase 02 — Design Foundations**: Tokens in @theme, base kit components, a /dev preview page.
- [ ] **Phase 03 — App Shell**: Root layout, navigation, footer, error/loading/not-found pages.
- [ ] **Phase 04 — Data Layer**: Schemas and types, the mock or real data access, first read path.
- [ ] **Phase 05 — <First feature>**: <The feature everything else depends on>.
- [ ] **Phase NN — <Next feature>**: <…>.
- [ ] **Phase NN — Hardening**: Error states, accessibility pass, performance budget.
- [ ] **Phase NN — E2E Suite**: Playwright Test flows for the critical paths.
- [ ] **Phase NN — Deployment**: Hosting, environment config, domain.
```

#### Open Questions worth looking for

Briefs often leave these undecided. Check that `project-overview.md` § Open Questions covers the ones that apply:

- **Empty states.** What a page shows before there is any data.
- **Errors the user can fix vs. can't.** Retry, edit, or contact.
- **Auth boundaries.** Which pages and actions need sign-in, and what a guest sees.
- **Ordering and ties.** Default sort, and how equal values are ordered.
- **Time.** Time zone for display and for "today"; relative vs. absolute dates.
- **Pagination.** Page size, infinite scroll or pages, and what happens to the position on back-navigation.
- **Responsive scope.** Which widths are designed, and what is hidden on mobile.
- **Rendering.** Which pages must be static or indexed by search engines, and which are per-user.
- **Limits.** Upload sizes, rate limits, maximum lengths.

---

# Part 4 — Verify

## 14. Testing and validation criteria

Run these in Phase H, and again after any change to the template. Every test has a pass condition.

### 14.1 Tooling

| # | Test | Pass | Result (2026-12-13) |
| --- | --- | --- | --- |
| T1 | Fresh clone: `npm ci && npm run check` | Exit code 0 | ✅ Pass after fix: was ❌ (`.mcp.json` had no final newline); `npm run format` fixed it, check exits 0 |
| T2 | Lint bites: add `const unused = 1;` to `src/lib/utils.ts`, run `npm run lint` | Fails; passes after removal | ✅ Pass: `no-unused-vars` warning fails `--max-warnings=0` (exit 1); exit 0 after removal |
| T3 | Format bites: change `'p-4'` to `"p-4"` in `utils.test.ts`, run `npm run format:check` | Fails; `npm run format` fixes it | ✅ Pass: `format:check` exit 1; `npm run format` restores the file byte for byte |
| T4 | Types bite: add `export const x: string = 1;` to `utils.ts`, run `npm run typecheck` | Fails; passes after removal | ✅ Pass: TS2322, exit 2; exit 0 after removal |
| T5 | Tests bite: change an expected value in `utils.test.ts`, run `npm test` | Fails; passes after restore | ✅ Pass: 1 failed / 1 passed, exit 1; exit 0 after restore |
| T6 | The component template lints clean: `type Props = {}` and the unused `React` import in `page.tsx` | No ESLint error or warning | ✅ Pass: `page.tsx`, `layout.tsx` and a sample `type Props = {}` component lint clean |
| T7 | `npm run dev` | The placeholder heading at http://localhost:3000, no console errors | ✅ Pass after fix: was ❌ (404 for `/favicon.ico`); C3a adds `icon.svg`, 0 console errors |
| T8 | `AGENTS.md` after `npm run dev` | `git status` shows no change (the block is current) | ✅ Pass: `git status` clean after `next dev` |

### 14.2 Claude Code

| # | Test | Pass | Result (2026-12-13) |
| --- | --- | --- | --- |
| C1 | `/memory` in a new session | Lists `CLAUDE.md`, `AGENTS.md` and the four context files; **not** `todo.md` | ✅ Pass (seen from session context, not the `/memory` UI): all six loaded, `todo.md` not |
| C2 | `/` menu | `/feature`, `/todo`, `/research`, `/cleanup` with their argument hints | ✅ Pass (seen from the skill list): all four, each with its `argument-hint` |
| C3 | `/agents` | `code-scanner`, `refactor-scanner`, `convention-auditor`, `ui-reviewer` | ✅ Pass (seen from the agent list): all four available |
| C4 | `/mcp` | `playwright` connected | ✅ Pass: Playwright tools answered (T7, C9) |
| C5 | `/todo current` | Reports Phase 01 — Setup, 0/1 complete, changes no file | ✅ Pass: Phase 01 — Setup, not started, 0/1; no file changed |
| C6 | `/feature` with no action | Explains the seven actions | ✅ Pass: lists load, start, test, review, manual, explain, complete |
| C7 | `/cleanup check` | A report, no file changed (`git status` clean) | ✅ Pass: 9-item report, nothing to clean; `git status` unchanged |
| C8 | "Use the convention-auditor agent on src/" | Findings in the report format (ideally none), no file changed | ✅ Pass: correct format, no file changed; 1 finding: `layout.tsx:3` imports `./globals.css` relatively |
| C9 | `ui-reviewer` on `/` | It navigates, resizes to 375/768/1280 and reports | ✅ Pass: navigated, resized to 375/768/1280, reported (the favicon 404, since fixed); it wrongly said `design.md` is missing |
| C10 | Ask Claude to commit a trivial change | It asks first; the commit message has no `Co-Authored-By` trailer | ⏭ Not run: needs a real commit request. `attribution.commit` is empty; no past commit has the trailer |

### 14.3 Template hygiene

| # | Test | Pass | Result (2026-12-13) |
| --- | --- | --- | --- |
| H1 | Search for leftover project content: read `context/` and `.claude/` for product names, domain terms or sample data | Only `<placeholders>`, instructions and generic rules | ✅ Pass: `context/` and `.claude/` are generic |
| H2 | Search for personal data: `grep -rE "/Users/\|osascript\|afplay" --exclude-dir=node_modules --exclude-dir=.git --exclude=template-setup.md .` | No matches | ✅ Pass: no matches (exit 1) |
| H3 | Every skeleton has placeholders or instructions, no invented content | Read `project-overview.md`, `todo.md`, `api-contract.md`, `design.md` | ✅ Pass: only placeholders and HTML-comment instructions |
| H4 | `context/README.md` lists exactly the files in `context/` | Compare with `ls context` | ✅ Pass: matches `ls context`; `research/` is listed as created on first use |
| H5 | `context/features/`, `fixes/`, `screenshots/` hold only `.gitkeep`; `docs/` only `template-setup.md` | `ls` | ✅ Pass |
| H6 | `current-feature.md` History is empty | Read it | ✅ Pass: only the instruction comment |
| H7 | `.gitignore` keeps `.env.example` and ignores `.env.local` | `git check-ignore -v .env.local` prints a rule; `git check-ignore .env.example` prints nothing | ✅ Pass: `.gitignore:32:.env*` for `.env.local`; nothing for `.env.example` |
| H8 | The README's structure table and § 4 match the tree | Phase G3 | ✅ Pass: README table and § 4 match the tree |

### 14.4 End to end

| # | Test | Pass | Result (2026-12-13) |
| --- | --- | --- | --- |
| E1 | Phase I dry run | Initialization prompts, `/todo spec` and `/feature load` behave as described; template repo unchanged | ⏭ Not run: needs a new GitHub repo from the template and a manual walkthrough |

---

## 15. Final checklist: the template is ready

**Repository**

- [ ] Named `nextjs-vibe-template`, description "Next.js starter template with a spec-driven Coding Agent workflow"
- [ ] **Template repository** ticked in Settings
- [ ] `main` is green: `npm run check` passes on a fresh clone

**App and tooling**

- [ ] Next.js App Router, TypeScript strict, `src/`, `@/*` alias
- [ ] Tailwind v4 CSS-first, no `tailwind.config.*`; `cn()` in `src/lib/utils.ts` with a test
- [ ] ESLint flat config with `eslint-config-prettier` and the two component-template rule tweaks
- [ ] Prettier with `.prettierrc` and `.prettierignore`
- [ ] Vitest with the `@` alias, Node environment, `src/**/*.test.ts`
- [ ] Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `format`, `format:check`, `test`, `test:watch`, `check`
- [ ] `.env.example` documented; `.gitignore` covers env, Playwright MCP output and Claude local files
- [ ] `layout.tsx` and `page.tsx` on the component template with `<Project Name>` placeholders
- [ ] No `public/` boilerplate SVGs; the generated favicon replaced by a placeholder `icon.svg`; no UI kit, data layer, auth or database
- [ ] `next.config.ts` keeps the `@tailwindcss/turbopack` loader, `cacheComponents` and `partialPrefetching`

**Claude Code**

- [ ] `CLAUDE.md` imports `@AGENTS.md` and the four context files; `todo.md` named in backticks, not imported
- [ ] `AGENTS.md` holds the current Next.js-managed block
- [ ] `.claude/settings.json`: curated allow-list, `attribution` off, no hooks, no absolute paths
- [ ] `.mcp.json`: Playwright
- [ ] Skills: `feature` (7 actions), `todo` (5 actions), `research`, `cleanup`, and `skills/README.md`
- [ ] Agents: `code-scanner`, `refactor-scanner`, `convention-auditor`, `ui-reviewer`, and `agents/README.md`

**Context**

- [ ] Reusable: `README.md`, `ai-interaction.md`, `coding-standards.md` (with both data-layer profiles), `current-feature.md`
- [ ] Skeletons: `project-overview.md`, `todo.md` (Phase 01 only)
- [ ] Optional: `api-contract.md`, `design.md`, `screenshots/.gitkeep`
- [ ] Empty: `features/.gitkeep`, `fixes/.gitkeep`
- [ ] `docs/template-setup.md` = this guide, with the "Built against" line

**Docs**

- [ ] README: what the template provides, prerequisites, the 7-step initialization checklist with prompts, commands, env vars, structure, workflow, customization, project docs
- [ ] All tests in § 14 pass, including the Phase I dry run

---

## Appendix A — Maintaining the template

- **Improve the template, not just the project.** When a project changes a skill, an agent, `ai-interaction.md` or a generic rule in `coding-standards.md`, ask whether every future project wants it. If so, make the same change in the template (as a normal `fix/` branch) so the next clone gets it.
- **Keep project knowledge out.** A rule that names a domain concept belongs in a project's § Project Rules, never in the template.
- **Upgrade on a schedule.** Every few months: `npx npm-check-updates` (or `npm outdated`), upgrade, run § 14, update the "Built against" line. Next.js major upgrades: follow its upgrade guide and codemods; `next dev` refreshes `AGENTS.md`.
- **Keep the three READMEs in step.** `README.md`, `context/README.md` and `.claude/*/README.md` describe the same tree; `/cleanup check` item 7 catches drift in a project, H4/H8 catch it in the template.

## Appendix B — Sources

- Next.js docs: AI agents guide and `agentRules` config (managed `AGENTS.md` block, `--agents-md`, bundled docs in `node_modules/next/dist/docs/`); `create-next-app` options; route props helpers `PageProps`/`LayoutProps` and `next typegen`; Next.js 16 upgrade guide (`next lint` removed in favour of the ESLint CLI)
- Claude Code docs: skills (frontmatter, commands merged into skills, `disable-model-invocation`), subagents (frontmatter fields), memory (`@` imports, imports skipped inside code spans, when `AGENTS.md` is read), settings (`attribution`, `includeCoAuthoredBy` deprecated), `.claude/` directory reference
