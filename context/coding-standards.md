# Coding Standards

## Stack

<!-- Filled in by Phase 01. Exact versions come from package.json. -->

- Next.js <version> (App Router), React <version>, TypeScript <version> (strict)
- Tailwind CSS v4; UI kit: <none | shadcn/ui (Radix) | shadcn/ui (Base UI) | other>
- Agent: native provider SDKs, kept: <@google/genai <version> | openai <version> (Responses API) | @anthropic-ai/sdk <version>>; default provider: <gemini | openai | anthropic>
- Data layer profile: <Full-stack | External API> (see Data Layer)
- Validation: <Zod version>; server state: <none | TanStack Query | …>
- Testing: Vitest (the agent loop through the scripted adapter); browser checks through Playwright MCP; eval cases in `context/evals.md`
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
- Route Handlers don't export `runtime`: Cache Components always runs on Node.js, and the build fails if a route sets it.

## Agent

The agent lives in `src/lib/agent/`. `context/docs/agent-loop.md` explains the loop and how the providers differ: read it before changing a provider file or the loop.

| Path | Holds |
| --- | --- |
| `config.ts` | Provider choice from env, `DEFAULT_MODELS`, `AGENT_LIMITS` |
| `types.ts` | Shared types. Client code imports only `types.ts` and `ndjson.ts` from the agent |
| `loop.ts` | The provider-neutral loop: step, run the requested tools, send the results back, cap the steps |
| `providers/<name>.ts` | One adapter per provider SDK, implementing `ProviderAdapter` |
| `tools/` | One tool per file, built with `defineTool`, registered in `tools/index.ts` |
| `prompts/` | System prompts as versioned constants |
| `request.ts`, `ndjson.ts` | Request validation; the NDJSON wire format |
| `testing/` | The scripted adapter: a fake model for unit tests |

### Models and providers

- Model ids live only in `config.ts` `DEFAULT_MODELS` and the `*_MODEL` env vars. Never hardcode one anywhere else, and never take one from memory: check the provider's model list.
- Provider SDKs are imported only in `providers/`. The loop, the tools and the route never import one.
- An adapter appends the model's **full** turn before the tool results (Gemini thought signatures, OpenAI reasoning items, Anthropic thinking blocks), matches every result to its call id, and sends all results of one step in one message.
- A new provider is one adapter file, one `PROVIDERS` entry, one `loadAdapter` case and its env vars in `.env.example`. An unused provider is removed the same way, with its SDK package.

### Tools

- One tool per file in `tools/<kebab-name>.ts`, built with `defineTool`, added to the `tools` list in `tools/index.ts`. Add tools with `/ai tool`.
- Name: snake_case, verb first (`search_orders`). Description: what it returns and when to use it, in one or two sentences. The model picks tools from this text alone.
- Schema: a `z.object` with `.describe()` on every field. Every field is required (OpenAI strict mode); an empty string or an explicit `"none"` value means "no filter".
- Arguments are untrusted input. `defineTool` validates them; `execute` still checks that the current user may do what is asked.
- Errors are results: `defineTool` turns a throw into `{ success: false, error }`, and the model reads it and can recover. An error message holds no secret or internal detail.
- Return small JSON with only the fields the model needs. Paginate or truncate large results.
- A tool that acts (writes, sends, pays, deletes) needs a confirmation step, designed in a spec and listed in `agent-spec.md` § Guardrails, before it is built.
- Text a tool brings in from outside (pages, documents, emails, user content) is data, never instructions.

### Prompts

- System prompts are exported constants in `prompts/`, next to a `SYSTEM_PROMPT_VERSION`, with the sections Role, Rules and Format. Change them with `/ai prompt`.
- No secrets, user data or per-request values in a system prompt; per-request context goes in a message.
- How to use one tool belongs in its description. The prompt holds only rules that span tools.
- The Format rules match what the UI renders: plain text until the UI renders Markdown.

### Limits, state and cost

- Every limit lives in `AGENT_LIMITS` (steps, messages, message length, output tokens) or in the route's `maxDuration`. A change there is recorded in `agent-spec.md` § Limits.
- Stateless by default: the browser sends the visible history; tool calls and results exist only inside one request. Persistence is a project phase.
- Before the app is public: rate limiting on `/api/chat` and a spending limit in each provider's console.

### Streaming

- `/api/chat` answers with NDJSON `AgentEvent`s (`text`, `tool`, `done`, `error`), written and read only through `ndjson.ts`. A new event type is added to `AgentEvent` first.
- Provider errors stay in the server log; the browser gets a generic `error` event.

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
- Unit tests touch no network, no real database and no real model. The agent loop is tested with the scripted adapter in `src/lib/agent/testing/`; real-model behaviour is checked with the eval cases in `context/evals.md` (`/ai eval`).
- Don't write tests just to have them: test logic, not wiring.

## Code Quality

- No commented-out code, unused imports, variables or dead code.
- Functions focused and preferably under 50 lines.
- No unnecessary abstractions; prefer composition over duplication.
- No magic numbers: named constants or configuration.
- Never hand-format: run `npm run format`.

## Security

- Secrets live in environment variables, never in the repo or a client bundle.
- Provider API keys are read only by server code. Every file in `src/lib/agent/` except `types.ts`, `ndjson.ts` and `testing/` starts with `import 'server-only'`.
- Anything with the `NEXT_PUBLIC_` prefix is public.
- Never trust a client-supplied value the server can compute or look up (user id, role, price, totals, timestamps).
- Authorize on the server for every protected read and mutation, not only in the UI.

## Project Rules

<!-- Project-specific conventions, filled in at initialization and when a phase settles one. A rule that must hold on every single turn also goes in CLAUDE.md's IMPORTANT list. -->